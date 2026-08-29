# RAG Step-by-Step Code Walkthroughs (Interactive Notebook Way)

Welcome to the hands-on code folder for learning **Retrieval-Augmented Generation (RAG)**! This series is structured as a step-by-step masterclass, guiding you through each component of a production-grade RAG pipeline.

Instead of standard, bulky Jupyter notebooks, these guides are implemented as **Interactive Python Scripts (`.py`)**. 

---

## 🛠️ How to run these interactive files in VS Code

1. Open this folder in VS Code.
2. Install the **Python Extension** and the **Jupyter Extension** (if not already installed).
3. Open any of the `.py` files (e.g., `01_ingestion_chunking_embeddings.py`).
4. You will see `Run Cell` or `Debug Cell` clickable buttons above lines starting with `# %%`.
5. Click **Run Cell** to run individual blocks of code step-by-step in the interactive window on the right. You can inspect variables, modify code, and play with parameters.

---

## 📚 Curriculum & Pipeline Roadmap

Each file represents a critical stage of the RAG pipeline. Each component contains its standard implementation, a comparison of alternative approaches, and code examples explaining "why" a certain design is chosen.

```
                  ┌───────────────────────────────┐
                  │          Raw Data             │
                  └──────────────┬────────────────┘
                                 │
             [Module 1]          ▼
                  ┌───────────────────────────────┐
                  │ 1. Loaders & Document Cleaners│
                  │ 2. Text Chunking & Splitting  │
                  │ 3. Embedding Models / Matryosh│
                  └──────────────┬────────────────┘
                                 │
             [Module 2]          ▼
                  ┌───────────────────────────────┐
                  │ 4. Vector vs Sparse (BM25)    │
                  │ 5. Hybrid Search & RRF Fusion │
                  │ 6. MMR Diversity & Parent-Doc  │
                  │ 7. Two-Stage Cross-Reranking  │
                  └──────────────┬────────────────┘
                                 │
             [Module 3]          ▼
                  ┌───────────────────────────────┐
                  │ 8. Prompt Grounding & Citations│
                  │ 9. Token Budgeting & Truncate  │
                  │ 10. CRAG, HyDE & Agentic RAG  │
                  └──────────────┬────────────────┘
                                 │
             [Module 4]          ▼
                  ┌───────────────────────────────┐
                  │ 11. RAGAS Metrics Evaluation  │
                  │ 12. Production Redis Caching  │
                  │ 13. Async celery Ingestion    │
                  └───────────────────────────────┘
```

### [Module 1: Ingestion, Chunking & Embeddings](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/09_GENAI_RAG/code/01_ingestion_chunking_embeddings.py)
*   **Document Loaders**: Choosing PyMuPDF (speed), PDFPlumber (tables), or custom stream loaders.
*   **Chunking Strategies**: Recursive Character vs. Semantic vs. Markdown splitting.
*   **Embeddings**: Comparing OpenAI, local Sentence-Transformers, and Matryoshka dimension truncation.

### [Module 2: Advanced Retrieval & Reranking](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/09_GENAI_RAG/code/02_retrieval_reranking.py)
*   **Keyword vs Semantic**: Implementing BM25 alongside dense vector similarity.
*   **RRF Fusion**: Blending scores with Reciprocal Rank Fusion.
*   **MMR & Parent-Child**: Optimizing context size and ensuring content diversity.
*   **Reranking**: Bi-encoders vs. Cross-Encoders using local models.

### [Module 3: Generation & Advanced RAG Architectures](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/09_GENAI_RAG/code/03_generation_architectures.py)
*   **Prompt Grounding**: Strict system prompting constraints to eliminate hallucinations.
*   **Token Budgeting**: Measuring token lengths before calling APIs.
*   **HyDE**: Hypothetical document embeddings to handle short or vague queries.
*   **CRAG (Corrective RAG)**: Validating context relevance and falling back to search APIs.
*   **Agentic RAG**: Routing queries autonomously using LLM tool calling.

### [Module 4: Evaluation, Caching & Production Ops](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/09_GENAI_RAG/code/04_evaluation_production.py)
*   **RAGAS Evaluation**: Faithfulness, Answer Relevance, and Context Recall.
*   **Redis Caching**: Speeding up queries using exact matching and semantic vector similarity.
*   **Async Scaling**: Celery queue templates for background file processing.

---

## 🛠️ Required Dependencies

To run the interactive scripts, install the required packages using pip:

```bash
pip install langchain langchain-community langchain-openai langchain-text-splitters sentence-transformers rank_bm25 tiktoken ragas datasets redis celery pdfplumber numpy pytesseract pdf2image
```
*Note: Make sure your environment has a configured OpenAI API Key (or alternative LLM configuration) to run API-based cells.*
