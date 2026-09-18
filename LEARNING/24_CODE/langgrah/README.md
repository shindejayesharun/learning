# LangGraph & LangChain Multilingual Embedding Tutorials

This folder contains hands-on tutorials and Jupyter Notebooks demonstrating how to build agentic, stateful AI systems with multilingual capabilities.

## 📓 Notebooks

- **[`multilingual_embeddings_langchain_langgraph.ipynb`](./multilingual_embeddings_langchain_langgraph.ipynb)**:
  - **Theory**: Shared high-dimensional semantic spaces across languages (English, Hindi, Spanish, French, Japanese, etc.).
  - **Google `text-embedding-004`**: Task types (`retrieval_document`, `retrieval_query`) and Matryoshka Representation Learning (768 -> 256 dimensions).
  - **Cosine Similarity Matrix**: Cross-lingual semantic alignment verification.
  - **Cross-Lingual RAG**: English knowledge base queried in Hindi, Spanish, and French with zero pre-translation.
  - **Stateful LangGraph Agent**: A 5-node graph implementing language detection, vector search, relevance guardrails, and localized response synthesis.
  - **Model Comparison**: Google vs. Hugging Face (`BGE-M3`) vs. Cohere vs. OpenAI.

## 🚀 How to Run

1. Open this workspace in VSCode / Antigravity IDE.
2. Select the Python kernel from the virtual environment:
   `LEARNING/24_CODE/langchain/langchain_course/.venv/Scripts/python.exe` (or `langchain-course`).
3. Run the cells sequentially!
