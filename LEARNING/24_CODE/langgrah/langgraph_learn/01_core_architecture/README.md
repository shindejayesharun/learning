# Phase 1: Core LangGraph Architecture & Graph Construction

## 🎯 Learning Objectives
- Define state schemas using `TypedDict`, Pydantic `BaseModel`, and custom reducer functions.
- Master channel reducers: overwrite, `operator.add`, and `add_messages` (deduplication, replacement, `RemoveMessage`).
- Build nodes as functional state transformers with partial updates.
- Connect graphs using `START`, `END`, static edges, and dynamic conditional edges (`add_conditional_edges`, `tools_condition`).
- Compile and visualize graphs using `draw_ascii()` and `draw_mermaid()`.
- Execute graphs via `.invoke()`, `.ainvoke()`, and `.batch()` with recursion safety limits.

## 📂 Target Structure
- `01_state_definition_and_reducers.py`: Custom state schemas, overwrite channels, and custom reducer logic.
- `02_add_messages_reducer_deep_dive.py`: Working with `add_messages`, message IDs, updates, and `RemoveMessage`.
- `03_simple_state_graph.py`: Minimal working `StateGraph` with sync and async nodes.
- `04_conditional_routing.py`: Dynamic branching based on state values and LLM decisions.
- `05_graph_visualization.py`: Exporting ASCII, Mermaid diagrams, and image flowcharts.
- `README.md`: This guide.

