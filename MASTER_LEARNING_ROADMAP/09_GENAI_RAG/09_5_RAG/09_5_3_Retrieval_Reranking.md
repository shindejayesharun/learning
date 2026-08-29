# 9.5.3 Advanced Retrieval & Reranking Strategies

Retrieval quality dictates RAG accuracy. Simple vector search often retrieves redundant or irrelevant chunks. This guide details advanced retrieval patterns, mathematical fusions, and post-retrieval reranking pipelines.

---

## 9.5.3.1 Diversity Retrieval: MMR (Maximal Marginal Relevance)

Standard similarity search retrieves the top-$k$ closest vectors. If the closest documents are nearly identical, the context window is wasted on redundant information. 

**Maximal Marginal Relevance (MMR)** balances query relevance with document diversity:
$$\text{MMR} = \arg\max_{\mathbf{u} \in R \setminus S} \left[ \lambda \cdot \text{Sim}(\mathbf{u}, \mathbf{q}) - (1 - \lambda) \cdot \max_{\mathbf{s} \in S} \text{Sim}(\mathbf{u}, \mathbf{s}) \right]$$

*   $R$: Candidate pool of retrieved documents.
*   $S$: Set of documents already selected for final context.
*   $\lambda$ (Lambda): Parameter between $0$ and $1$. 
    *   $\lambda = 1.0$: Pure similarity search (no diversity check).
    *   $\lambda = 0.0$: Pure diversity (selects documents most different from already selected ones).
    *   $\lambda \approx 0.5$ (Default): Optimal balance.

```python
# LangChain MMR Retrieval Pattern
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings

db = Chroma(persist_directory="./db", embedding_function=OpenAIEmbeddings())

retriever = db.as_retriever(
    search_type="mmr",
    search_kwargs={"k": 4, "fetch_k": 20, "lambda_val": 0.5}
)
# fetch_k = 20: Retrieve 20 candidates first, then filter down to the 4 most diverse using MMR.
```

---

## 9.5.3.2 Hybrid Search & Reciprocal Rank Fusion (RRF)

**Hybrid Search** combines the strengths of **Dense Vector Search** (matching semantic meaning and synonyms) with **Sparse Keyword Search** (BM25 matching exact words, serial numbers, product SKUs, or codes).

```
               ┌─────────────────────────┐
               │       User Query        │
               └────┬───────────────┬────┘
                    │               │
                    ▼               ▼
             ┌────────────┐   ┌────────────┐
             │ Dense Search│   │ Sparse BM25│
             │ (Semantic) │   │ (Keywords) │
             └──────┬─────┘   └─────┬──────┘
                    │               │
                    ▼               ▼
             [ Rank List A]   [ Rank List B]
                    │               │
                    └───────┬───────┘
                            │ (RRF Score Fusion)
                            ▼
                     [ Final Fusion List ]
```

To merge these two distinct scoring systems (cosine distances vs. BM25 scores), we apply **Reciprocal Rank Fusion (RRF)**. RRF evaluates the rank of a document across both lists, rather than using raw score values:

$$\text{RRF Score}(d \in D) = \sum_{m \in M} \frac{1}{k + r_m(d)}$$

*   $M$: The set of retrieval systems (Dense and Sparse).
*   $r_m(d)$: The rank index of document $d$ in system $m$ (1-indexed).
*   $k$: A smoothing constant (typically set to $60$). It prevents high-ranking documents from dominating the scoring equation.

### Python RRF Implementation

```python
from collections import defaultdict

def reciprocal_rank_fusion(dense_results: list, sparse_results: list, k: int = 60) -> list:
    """
    Fuses two rank lists (each list containing document strings/IDs) using RRF.
    """
    rrf_scores = defaultdict(float)
    
    # 1. Process Dense Vector Rank List
    for rank, doc in enumerate(dense_results, start=1):
        rrf_scores[doc] += 1.0 / (k + rank)
        
    # 2. Process Sparse Keyword Rank List
    for rank, doc in enumerate(sparse_results, start=1):
        rrf_scores[doc] += 1.0 / (k + rank)
        
    # 3. Sort documents by descending RRF score
    sorted_docs = sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)
    return sorted_docs
```

---

## 9.5.3.3 Advanced Retrieval Paradigms

### 1. Multi-Query Retrieval
If the user's query is poorly phrased, vector search may miss relevant chunks. Multi-Query retrieval utilizes an LLM to generate 3-5 variations of the user query, executes vector searches for all variations, and takes the union of the retrieved documents.

```python
from langchain_openai import ChatOpenAI
from langchain.retrievers.multi_query import MultiQueryRetriever

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.0)
multi_query_retriever = MultiQueryRetriever.from_llm(
    retriever=db.as_retriever(),
    llm=llm
)
```

### 2. Parent Document Retriever
*   **The Problem**: Small chunks (e.g. 200 tokens) yield high semantic embedding precision but lack surrounding context, causing the LLM to write incomplete answers.
*   **The Solution**: Split documents into large **Parent** chunks (e.g. 2000 tokens) and segment those further into small **Child** chunks (e.g. 200 tokens). Embed and search over the Child chunks in the Vector DB, but retrieve and feed the corresponding Parent chunks to the LLM.

```python
from langchain.retrievers import ParentDocumentRetriever
from langchain.storage import InMemoryStore
from langchain_text_splitters import RecursiveCharacterTextSplitter

# Storage mapping child elements to parent elements
store = InMemoryStore()

child_splitter = RecursiveCharacterTextSplitter(chunk_size=200, chunk_overlap=20)
parent_splitter = RecursiveCharacterTextSplitter(chunk_size=2000, chunk_overlap=200)

parent_retriever = ParentDocumentRetriever(
    vectorstore=db,
    docstore=store,
    child_splitter=child_splitter,
    parent_splitter=parent_splitter
)
```

---

## 9.5.3.4 Post-Retrieval Reranking

Retrieval systems usually fetch $50$-$100$ candidate chunks to ensure high recall. However, sending all these chunks to the LLM increases token costs and latency. We use a two-stage retrieval pipeline:
1.  **Stage 1 (Retrieval)**: Fast vector search retrieves top $50$ candidates.
2.  **Stage 2 (Reranking)**: A highly accurate **Cross-Encoder** re-scores and prunes the candidate list down to the top $5$ chunks.

```
Incoming Query ──► Stage 1: Vector Search ──► Top 50 Chunks ──► Stage 2: Cross-Encoder ──► Top 5 Chunks
```

### Bi-Encoder vs. Cross-Encoder
*   **Bi-Encoder (Stage 1)**: Embeds the query and documents independently. The similarity is calculated via a fast dot product. Ideal for searching over millions of records.
*   **Cross-Encoder (Stage 2)**: Feeds the query and document *together* into the attention layers of a BERT-like model: `Attention(Query [SEP] Document)`. This allows full token-to-token cross-attention, yielding extremely accurate relevance scoring at the cost of higher latency.

```python
# Stage 2 Local Cross-Encoder Reranking using Hugging Face models
from sentence_transformers import CrossEncoder

# Load reranker model locally
rerank_model = CrossEncoder("mixedbread-ai/mxbai-rerank-large-v1")

# List of documents fetched from Stage 1 Vector Search
documents = [
    "ASIC architectures are optimized for deep learning operations.",
    "BPE tokenization splits text into subword coordinates."
]
query = "Explain hardware chips for neural networks."

# Predict relevance scores for Query-Document pairs
pairs = [[query, doc] for doc in documents]
scores = rerank_model.predict(pairs)

# Combine and sort
reranked = sorted(zip(documents, scores), key=lambda x: x[1], reverse=True)
print("Best match:", reranked[0][0])
```
