# Phase 1 — Core LangGraph Architecture (`01_foundations/`)

This folder covers **Phase 1 (1.1–1.4)**, **Stage 2**, and **Milestone Gate A** from the master [README.md](../README.md).
Every example runs **100% deterministically without API keys**.

## Files in This Folder

1. [`01_state_definition.py`](./01_state_definition.py) — Compares `TypedDict`, Pydantic `BaseModel`, and `dataclasses` state schemas; demonstrates overwrite channels, `operator.add`, `add_messages` (dedup/update by `id` and `RemoveMessage`), custom reducers (`merge_dicts`, sliding window), parallel write reduction, and `input_schema` / `output_schema` separation.
2. [`02_simple_graph.py`](./02_simple_graph.py) — Builds static and parallel fan-out/fan-in `StateGraph`s using `START` and `END`, sync & `async` nodes, `RunnableConfig` metadata access, `draw_ascii()` / `draw_mermaid()` inspection, `invoke()`, `ainvoke()`, and `batch()`.
3. [`03_conditional_routing.py`](./03_conditional_routing.py) — Implements `add_conditional_edges` with explicit `path_map`, a bounded draft-revise loop, `GraphRecursionError` safety via `recursion_limit`, and `tools_condition` from `langgraph.prebuilt`.
4. [`test_foundations.py`](./test_foundations.py) — Pytest suite verifying reducers, parallel merges, schema boundaries, async/batch execution, conditional routing, `tools_condition`, and recursion limits.

## Graph Topology (Conditional Loop Example)

```mermaid
flowchart LR
    START([START]) --> classify[classify_ticket]
    classify -->|billing| billing[handle_billing]
    classify -->|technical| tech[handle_technical]
    billing --> draft[draft_response]
    tech --> draft
    draft --> validate{validate_draft}
    validate -->|revise| draft
    validate -->|pass or max_attempts| END([END])
```

## Setup & Run Commands

From `LEARNING/24_CODE/langgrah/langgraph_learn`:

```powershell
# Activate the virtual environment
.\.venv\Scripts\Activate.ps1

# Run each Phase 1 script
python 01_foundations/01_state_definition.py
python 01_foundations/02_simple_graph.py
python 01_foundations/03_conditional_routing.py

# Run Phase 1 tests
pytest 01_foundations/test_foundations.py -v
```

## Side Effects, Persistence & Security Notes

- **External side effects:** None — all nodes use deterministic local Python logic (no LLM API calls or DB writes).
- **Persisted data:** None — `compile()` runs in-memory without a checkpointer (checkpointers arrive in Phase 3).
- **Security assumption:** Input/output schema separation prevents internal intermediate fields (such as raw internal notes or secrets) from leaking in the graph's public return dict.

## Milestone Gate A — Readiness Check

Before moving to `02_tooling_and_react/`, verify you can:
1. Draw a graph, define its state schema, run it, and explain each super-step transition.
2. Predict how `overwrite`, `operator.add`, `add_messages`, and custom reducers combine updates — especially when parallel nodes write the same key.
3. Separate `input_schema`, internal `state_schema`, and `output_schema`.
4. Stop a cyclic graph safely using both a state counter (`max_attempts`) and `config={"recursion_limit": ...}`.
