# Phase 7: Advanced Control Patterns & Memory Stores

## 🎯 Learning Objectives
- Build reflection and self-correction loops (Reflexion / Actor-Critic architectures).
- Develop self-healing agents (e.g., automated SQL error recovery, code debugging in sandbox).
- Master cross-thread long-term memory with `langgraph.store` (`BaseStore`, `InMemoryStore`, `PostgresStore`).
- Implement episodic memory, user profiles, and preference extraction across different sessions.
- Perform semantic vector search over stored long-term memories.
- Control graph flow using the modern `Command(update=..., goto=...)` API.

## 📂 Target Structure
- `01_reflection_and_self_correction.py`: Generator $\rightarrow$ Critic $\rightarrow$ Revision loop.
- `02_self_healing_sql_agent.py`: Catching DB syntax/schema errors and iterating automatically.
- `03_long_term_memory_store.py`: Cross-thread user memory using `langgraph.store`.
- `04_semantic_memory_search.py`: Embedding-based retrieval of past user interactions.
- `05_command_api_flow_control.py`: Dynamic branching and atomic state mutation with `Command`.
- `README.md`: This guide.

