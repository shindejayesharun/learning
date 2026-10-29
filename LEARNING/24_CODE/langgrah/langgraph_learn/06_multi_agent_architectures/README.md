# Phase 6: Subgraphs, Dynamic Map-Reduce & Multi-Agent Topologies

## 🎯 Learning Objectives
- Design modular subgraphs with shared or isolated state schemas.
- Implement dynamic parallelism using the `Send` API (Map-Reduce fan-out and fan-in).
- Master industry multi-agent design patterns:
  - **Router / Triage Agent**: Intent classification and delegation.
  - **Supervisor / Coordinator Pattern**: Central orchestrator directing specialized workers.
  - **Peer-to-Peer / Decentralized Hand-offs**: Direct agent-to-agent transfers (Swarm style).
  - **Plan-and-Execute**: Planner $\rightarrow$ Execution $\rightarrow$ Replanning loop.
  - **Hierarchical Multi-Agent Teams**: Supervisor of Supervisors.

## 📂 Target Structure
- `01_subgraphs_basics.py`: Embedding a compiled child graph inside a parent graph.
- `02_dynamic_map_reduce_send.py`: Parallel worker dispatch using the `Send` API.
- `03_router_agent_pattern.py`: Intent routing across domain-specific agents.
- `04_supervisor_orchestrator.py`: Centralized supervisor agent coordinating research, coding, and QA agents.
- `05_decentralized_handoffs.py`: Direct peer-to-peer agent transitions without a central supervisor.
- `06_plan_and_execute_architecture.py`: Dynamic planner and replanner agent system.
- `README.md`: This guide.

