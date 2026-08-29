# 9.5.5 RAG Evaluation, Caching, & Production Operations

To transition a RAG system from prototype to production, you must evaluate retrieval quality systematically, optimize query latency, and design resilient, asynchronous ingestion pipelines.

---

## 9.5.5.1 RAGAS Evaluation Framework

Manual inspection is insufficient to verify retrieval changes. The **RAGAS (Retrieval Augmented Generation Assessment)** framework evaluates RAG pipelines using LLM-assisted metrics:

```
                            [ User Question ]
                                   │
                    ┌──────────────┴──────────────┐
                    ▼                             ▼
             [ Contexts ] ───► (Faithfulness) ───► [ LLM Answer ]
                    ▲                             ▲
                    │     (Context Recall)        │ (Answer Relevance)
                    └─────────────────────────────┼───────────────────
                                                  │
                                           [ Ground Truth ]
```

### 1. Faithfulness
Measures if the generated answer is grounded *only* in the retrieved context, penalizing hallucinations.
*   **Measurement**: The LLM extracts statements from the generated answer and checks if each statement can be mathematically inferred from the context.
*   **Score**: $0.0$ to $1.0$ (Higher is better).

### 2. Answer Relevance
Measures if the generated answer directly addresses the user's question.
*   **Measurement**: The LLM generates $N$ hypothetical questions based on the generated answer, embeds them, and calculates similarity with the user's original question.
*   **Score**: $0.0$ to $1.0$ (Higher is better).

### 3. Context Recall
Measures if the retrieved context contains all the necessary information to construct the ground truth answer.
*   **Measurement**: Verifies if the facts in the ground truth answer are present in the retrieved context.
*   **Score**: $0.0$ to $1.0$ (Higher is better).

### Python RAGAS Pipeline Integration

```python
from datasets import Dataset
from ragas import evaluate
from ragas.metrics import faithfulness, answer_relevance, context_recall
from langchain_openai import ChatOpenAI

# 1. Define evaluation dataset (Question, Answer, Retrieved Contexts, Ground Truth)
data = {
    "question": ["What is the voltage limit of our proprietary power box?"],
    "answer": ["The voltage limit is 24V according to the engineering logs."],
    "contexts": [["Proprietary power box unit specs: Voltage limit is 24V. Operating temperature is 0-45C."]],
    "ground_truth": ["The voltage limit of the proprietary power box is 24V."]
}

dataset = Dataset.from_dict(data)

# 2. Configure LLM Judge
eval_llm = ChatOpenAI(model="gpt-4o", temperature=0.0)

# 3. Run evaluation
result = evaluate(
    dataset=dataset,
    metrics=[faithfulness, answer_relevance, context_recall],
    llm=eval_llm
)

print("RAGAS Evaluation Scores:")
print(f"Faithfulness (Groundedness): {result['faithfulness']:.2f}")
print(f"Answer Relevance: {result['answer_relevance']:.2f}")
print(f"Context Recall: {result['context_recall']:.2f}")
```

---

## 9.5.5.2 Production Redis Caching Layer

To optimize query latencies and reduce LLM token costs, insert a caching layer before the RAG query pipeline.

```
                          ┌───────────────────────────┐
                          │      Incoming Query       │
                          └─────────────┬─────────────┘
                                        │
                                        ▼
                          ┌───────────────────────────┐
                          │    Exact Match Cache      │ ──► Hit ──► Return Response
                          └─────────────┬─────────────┘
                                        │ Miss
                                        ▼
                          ┌───────────────────────────┐
                          │   Semantic Vector Cache   │ ──► Hit ──► Return Response
                          └─────────────┬─────────────┘
                                        │ Miss
                                        ▼
                          ┌───────────────────────────┐
                          │    RAG Query Pipeline     │
                          └───────────────────────────┘
```

*   **Exact Match Cache**: Fast key-value match in Redis (e.g., matching the exact raw string hash).
*   **Semantic Cache**: Embeds the query and checks if a semantically equivalent query exists in the cache (using cosine distance).

---

## 9.5.5.3 Asynchronous Ingestion with Celery

Ingesting large documents (e.g. 500-page PDF manuals) is a blocking operation. The system must process files asynchronously using task queues.

```
                       ┌─────────────────────────┐
                       │   Client File Upload    │
                       └────────────┬────────────┘
                                    │
                                    ▼
                       ┌─────────────────────────┐
                       │     Publisher (API)     │
                       └────────────┬────────────┘
                                    │ (Publish Ingestion Job)
                                    ▼
                       ┌─────────────────────────┐
                       │   RabbitMQ / Redis      │
                       └────────────┬────────────┘
                                    │ (Worker Pick Up)
                                    ▼
                       ┌─────────────────────────┐
                       │  Celery Ingestion Worker│
                       │   (Load, Chunk, Embed)  │
                       └────────────┬────────────┘
                                    │
                                    ▼
                       ┌─────────────────────────┐
                       │       Vector DB         │
                       └─────────────────────────┘
```

### Python Ingestion Task Blueprint

```python
# tasks.py (Celery Task Worker configuration)
from celery import Celery
from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Milvus
from langchain_openai import OpenAIEmbeddings

# Configure Celery with Redis broker
app = Celery("ingestion_workers", broker="redis://localhost:6379/0")

@app.task
def process_document_ingestion_task(file_path: str, collection_name: str):
    """
    Asynchronous document ingestion runner. 
    Processes heavy loads in the background.
    """
    print(f"Starting ingestion process for: {file_path}")
    
    # 1. Load document
    loader = PyMuPDFLoader(file_path)
    docs = loader.load()
    
    # 2. Chunk document
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    chunks = splitter.split_documents(docs)
    
    # 3. Embed and Index in Milvus
    embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
    Milvus.from_documents(
        documents=chunks,
        embedding=embeddings,
        collection_name=collection_name,
        connection_kwargs={"host": "localhost", "port": "19530"}
    )
    
    print(f"Successfully indexed {len(chunks)} chunks into Milvus.")
    return {"status": "SUCCESS", "chunks_indexed": len(chunks)}
```

---

## 9.5.5.4 Production Telemetry & Monitoring Metrics

Production RAG monitors must capture latency bottlenecks and quality metrics over time:

1.  **Retrieval Latency ($p_{50}, p_{95}, p_{99}$)**: Measures the time required to perform vector similarity queries on the Vector DB. Slow searches suggest index misconfigurations or memory exhaustion.
2.  **LLM Latency / Time-to-First-Token (TTFT)**: Measures generation delay. Essential for optimizing streaming user experiences.
3.  **End-to-End Latency**: Sum of retrieval + rerank + prompt formatting + generation.
4.  **Error Rates**: Throttling errors (429), DB connection loss, or embedding generation failures.
5.  **Graceful Degradation / Empty Retrieval Handling**: If the database returns 0 relevant documents, the system should catch the empty context state and degrade gracefully by outputting: *"Information not found in database. Searching external indices..."* rather than raising an unhandled exception or hallucinating.
