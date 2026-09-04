# 9.5.1 RAG Fundamentals & Architecture

Retrieval-Augmented Generation (RAG) is a pattern that optimizes LLM output by querying an external knowledge base before generating a response. This allows the model to access dynamic, proprietary, or real-time data without the cost and latency of retraining parameters.

---

## 9.5.1.1 What is RAG?

In a standard generative setup, the model relies entirely on its parametric memory (weights learned during pre-training). If asked about recent developments, proprietary datasets, or specific system states, it may hallucinate or fail.

**Retrieval-Augmented Generation** bridges this gap:
1.  **Retrieval Phase**: An external database (usually a Vector DB) is queried with the user's prompt to retrieve relevant document chunks.
2.  **Augmentation Phase**: The retrieved document chunks are appended directly into the prompt context along with the user's original query.
3.  **Generation Phase**: The augmented prompt is sent to the LLM, which generates a grounded response.

### The Origin Paper (Meta AI, 2020)
RAG was formally introduced by Lewis et al. in the paper *"Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"* (NeurIPS, 2020). The paper combined a pre-trained sequence-to-sequence model (BART) with a dense vector retriever (DPR - Dense Passage Retrieval), demonstrating that coupling parametric memory with non-parametric memory yielded state-of-the-art results on open-domain question answering.

---

## 9.5.1.2 RAG vs. Fine-Tuning

Developers often debate whether to use RAG or Fine-Tuning to teach a model new information. The comparison below illustrates their structural trade-offs:

| Aspect | Retrieval-Augmented Generation (RAG) | Fine-Tuning (FT) |
| :--- | :--- | :--- |
| **Primary Goal** | **Knowledge Access**: Grounding the model with factual details and dynamic information. | **Behavioral Modification**: Customizing writing style, formatting output, or teaching syntax. |
| **Knowledge Update** | **Instant**: Update vectors in the database ($\approx$ milliseconds) with zero retraining. | **Slow**: Requires running training runs (epochs) which take hours to days. |
| **Hallucination Risk** | **Low**: The model cites specific contexts, allowing auditability. | **High**: The model retains knowledge in parameters; can still hallucinate under pressure. |
| **Setup Cost** | **Low-Moderate**: Setting up loaders, chunkers, and embedding databases. | **High**: Gathering/labeling dataset files, GPU compute time. |
| **Inference Latency** | **Higher**: Requires an extra vector query step (adds $10$-$100$ms). | **Lower**: The model processes the query directly; no external database hops. |
| **Token Cost** | **Higher**: Context chunks increase input token count per API request. | **Lower**: Prompts are shorter since the behavior is baked into the model. |

### The Combined Approach (The Hybrid Pattern)
In enterprise architectures, RAG and Fine-Tuning are not mutually exclusive. A common pattern is to:
1.  **Fine-tune** a small model (e.g., LLaMA-8B) on proprietary APIs, tool syntax, and formatting layouts to teach it *how* to act and structure its thoughts.
2.  Deploy **RAG** on top of the fine-tuned model to feed it the *factual data* it needs to answer user queries, ensuring both style alignment and factual grounding.

---

## 9.5.1.3 RAG Ingestion vs. Query Pipelines

A complete RAG system is divided into two distinct processing pipelines:

```
─────────────────────────────────────────────────────────────────────────────
INGESTION PIPELINE (Offline / Batch Processing)
─────────────────────────────────────────────────────────────────────────────
[ Raw Files ] ──► [ Loaders ] ──► [ Text Splitters ] ──► [ Embedding Model ]
                                                              │
                                                              ▼
                                                        [ Vector DB ]
                                                              ▲
─────────────────────────────────────────────────────────────────────────────
QUERY PIPELINE (Online / Real-time Execution)                 │
─────────────────────────────────────────────────────────────────────────────
[ User Query ] ──► [ Embedding Model ] ──► [ Similarity Search ]
                                                    │
                                                    ▼
                                            [ Context Chunks ]
                                                    │
                                                    ▼
[ LLM Generation ] ◄── [ Prompt Template + Context + Query ]
```

### 1. Ingestion Pipeline (Data Preparation)
Runs asynchronously or in batch jobs to prepare documents for search:
*   **Load**: Read raw files (PDFs, Word documents, Markdown, APIs) and convert them to plain text.
*   **Clean**: Strip out headers, footers, page numbers, and formatting noise.
*   **Chunk**: Split the document into small, logically coherent segments (chunks).
*   **Embed**: Convert text chunks into numerical vectors using an embedding model.
*   **Index**: Store the vectors and corresponding text payloads in a Vector Database.

### 2. Query Pipeline (Runtime Inference)
Executes in real-time when a user enters a question:
*   **Embed Query**: Vectorize the incoming user query using the same embedding model.
*   **Retrieve**: Search the Vector DB to find the $k$ most similar document chunks.
*   **Augment**: Insert the retrieved text chunks into the system prompt template.
*   **Generate**: Send the augmented prompt to the LLM to get the final answer.
