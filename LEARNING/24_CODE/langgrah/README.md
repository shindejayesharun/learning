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

- **[`agents_in_depth_langgraph.ipynb`](./agents_in_depth_langgraph.ipynb)**:
  - **Foundations**: The Agent Equation (`LLM + Tools + State + Planning Loop`).
  - **The ReAct Pattern**: Detailed trace of `Thought -> Action -> Observation -> Final Answer`.
  - **Pure LangGraph Architecture**: Custom `StateGraph`, `ToolNode`, and `tools_condition` without black-box abstractions.
  - **Multi-Turn Memory**: Session persistence using `MemorySaver` and `thread_id`.
  - **Human-in-the-Loop (HITL)**: Setting breakpoints (`interrupt_before=['tools']`) for manual trade/action approval.
  - **Multi-Agent Architectures**: Supervisor, Router-Worker, and Hierarchical Teams.

- **[`agent_architectures_production_masterclass.ipynb`](./agent_architectures_production_masterclass.ipynb)**:
  - **100% Real Computing Tools**: Zero dummy mocks or fake placeholders.
  - **Architecture 1 (Router / Classifier)**: Enterprise IT incident triage & automated routing.
  - **Architecture 2 (Autonomous ReAct)**: SRE live server diagnostics with real `psutil` CPU/RAM/Disk tools.
  - **Architecture 3 (Plan-and-Execute)**: Decomposed multi-stage infrastructure security audit & adaptive replanning.
  - **Architecture 4 (Reflexion / Actor-Critic)**: Production SQL generator with security guardrails & AST syntax validation on live `sqlite3`.
  - **Architecture 5 (Supervisor Multi-Agent)**: Hierarchical cross-functional engineering team (Supervisor + SRE + DB + Security).

## 🚀 How to Run

1. Open this workspace in VSCode / Antigravity IDE.
2. Select the Python kernel from the virtual environment:
   `LEARNING/24_CODE/langchain/langchain_course/.venv/Scripts/python.exe` (or `langchain-course`).
3. Run the cells sequentially!
