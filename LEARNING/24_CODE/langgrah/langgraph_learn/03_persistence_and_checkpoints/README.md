# Phase 3: Persistence, State Checkpointing & Time Travel

## 🎯 Learning Objectives
- Master checkpoint mechanics: super-steps, `StateSnapshot`, `values`, `next`, and parent pointers.
- Work with development checkpointers (`MemorySaver`) and embedded stores (`SqliteSaver`, `AsyncSqliteSaver`).
- Implement enterprise persistence using `PostgresSaver` / `AsyncPostgresSaver` with connection pooling.
- Manage multi-tenancy and session isolation using `thread_id` and `checkpoint_ns`.
- Perform time-travel debugging: state inspection, replaying past states, state forking, and manual state overrides (`update_state`).

## 📂 Target Structure
- `01_in_memory_persistence.py`: Basic session memory using `MemorySaver` and `thread_id`.
- `02_sqlite_persistence.py`: Local database checkpointing with `SqliteSaver`.
- `03_postgres_production_checkpointing.py`: Enterprise setup with `PostgresSaver` and `psycopg_pool`.
- `04_state_inspection_and_history.py`: `get_state()` and `get_state_history()` traversal.
- `05_time_travel_and_state_forking.py`: Replaying from previous checkpoint IDs and branching new timelines.
- `06_manual_state_mutation.py`: Using `update_state(..., as_node=...)` to correct agent trajectories.
- `README.md`: This guide.

