# LangGraph Master Curriculum: Zero to Production-Grade Agentic Engineering

> **Target Audience:** Python Engineers, AI/ML Developers, and Enterprise Architects  
> **Goal:** Master stateful, cyclic, multi-agent AI systems using LangGraph — from foundational state machines to fault-tolerant, horizontally scalable production deployments.  
> **Repository Location:** `LEARNING/24_CODE/langgrah/langgraph_learn`

---

## 🗺️ Master Curriculum Overview & Progression Path

```mermaid
flowchart TD
    P0["Phase 0: Foundations & Mental Models"] --> P1["Phase 1: Core LangGraph Architecture"]
    P1 --> P2["Phase 2: Tooling & Dynamic ReAct Loops"]
    P2 --> P3["Phase 3: Persistence, State & Checkpointing"]
    P3 --> P4["Phase 4: Human-in-the-Loop (HITL) Workflows"]
    P4 --> P5["Phase 5: Streaming Internals & Real-Time UX"]
    P5 --> P6["Phase 6: Subgraphs & Multi-Agent Topologies"]
    P6 --> P7["Phase 7: Advanced Agentic Patterns & Memory Stores"]
    P7 --> P8["Phase 8: Production Hardening, Resilience & Security"]
    P8 --> P9["Phase 9: Observability, Evals & Deterministic Testing"]
    P9 --> P10["Phase 10: LangGraph Cloud, Fast-API & Microservices"]
    P10 --> P11["Phase 11: Production Capstone Projects"]
```

---

## 📌 Phase 0: Prerequisites & Foundational Mental Models

> [!NOTE]
> Understanding *why* LangGraph exists is prerequisite to writing good graphs. LangGraph treats LLM applications not as unidirectional prompt chains, but as **stateful, cyclic finite state machines (FSMs)**.

- [ ] **0.1 Python 3.10+ Advanced Typing & Async Core**
  - [ ] `typing.TypedDict` with total/non-total keys and inheritance.
  - [ ] `typing.Annotated` metadata wrappers and custom type qualifiers.
  - [ ] Pydantic v2 `BaseModel`, `Field`, custom validators, and model serialization.
  - [ ] Asyncio fundamentals: event loops, `async`/`await`, `asyncio.gather()`, async generators (`async for`), and task cancellation.
  - [ ] Functional immutability vs. in-place state mutation tradeoffs.

- [ ] **0.2 The Evolution of LLM Orchestration**
  - [ ] **Chains (LCEL / Prompt Chaining):** `RunnableSequence` ($A \rightarrow B \rightarrow C$). Why linear DAGs fail when systems need error correction, validation, or iterative loops.
  - [ ] **Routing / Conditionals:** Simple branching ($A \rightarrow [B \text{ or } C]$).
  - [ ] **Cyclic Graphs (LangGraph):** Loops with exit conditions ($A \leftrightarrow B \rightarrow C$). Handling ReAct loops, self-correction, and iterative drafting.
  - [ ] **The Actor Model & FSMs:** Nodes as state transformers ($S_{t+1} = f(S_t, A)$), edges as control flow transitions, and channels as communication buses.

- [ ] **0.3 LangGraph Ecosystem Architecture**
  - [ ] Core package: `langgraph` vs `langchain-core` vs `langchain`.
  - [ ] Storage & persistence packages: `langgraph-checkpoint`, `langgraph-checkpoint-sqlite`, `langgraph-checkpoint-postgres`.
  - [ ] Developer tooling: `langgraph-cli`, `langgraph-sdk`, LangGraph Studio, LangSmith integration.

---

## 📌 Phase 1: Core LangGraph Architecture & Graph Construction

- [ ] **1.1 Defining State Schemas**
  - [ ] **State Representation Choices:**
    - `TypedDict` (lightweight, zero runtime validation overhead).
    - Pydantic `BaseModel` (strict runtime type validation, serialization).
    - Python `dataclasses`.
  - [ ] **Channels & Reducer Mechanics:**
    - Overwrite channels (default behavior: last-write-wins).
    - Append channels: `Annotated[list, operator.add]`.
    - Built-in message reducer: `Annotated[Sequence[BaseMessage], add_messages]`.
      - Message deduplication by `id`.
      - In-place message replacement and deletion via `RemoveMessage(id=...)`.
    - Custom reducer functions (e.g., merging dictionaries, deduplicating entity sets, numerical accumulators, sliding window message pruning).
  - [ ] **Input / Output Schema Separation:**
    - Designing different schemas for external callers (`input_schema`, `output_schema`) vs internal execution state (`state_schema`).

- [ ] **1.2 Nodes: Functional State Transformers**
  - [ ] Node signature: `def node_func(state: State) -> dict | StateUpdate`.
  - [ ] Partial state updates: Returning only the delta keys that changed.
  - [ ] Synchronous vs. Asynchronous nodes (`def` vs `async def`).
  - [ ] Special Sentinel Nodes: `START` (entry point) and `END` (terminal exit).
  - [ ] Accessing runtime configs in nodes: `RunnableConfig`, `store`, and tags.

- [ ] **1.3 Edges & Control Flow**
  - [ ] **Static Edges:** `builder.add_edge("node_a", "node_b")` and `builder.add_edge(START, "entry_node")`.
  - [ ] **Conditional Edges:**
    - `builder.add_conditional_edges(source, routing_func, path_map)`.
    - Routing based on LLM decisions, tool calls, sentiment, confidence thresholds, or guardrails.
    - Prebuilt routing functions: `tools_condition` from `langgraph.prebuilt`.
    - Dynamic destination returns (returning target node name directly as string vs routing dictionary).

- [ ] **1.4 Compilation, Inspection & Execution**
  - [ ] Compiling the graph: `app = builder.compile()`.
  - [ ] Graph inspection and visualization:
    - `app.get_graph().draw_ascii()`
    - `app.get_graph().draw_mermaid()`
    - Exporting PNG/SVG visual flowcharts.
  - [ ] Execution entry points:
    - `app.invoke(input, config=...)`
    - `await app.ainvoke(input, config=...)`
    - `app.batch([...])` / `await app.abatch([...])`
  - [ ] Recursion limit safety: `config={"recursion_limit": 50}` to prevent runaway infinite loops.

```mermaid
graph LR
    START([START]) --> AgentNode[Agent: Model Call]
    AgentNode --> Decision{Tools Called?}
    Decision -- Yes --> ToolNode[Tool Execution Node]
    ToolNode --> AgentNode
    Decision -- No --> END([END])
```

---

## 📌 Phase 2: Tooling, ToolNode & Dynamic ReAct Loops

- [ ] **2.1 Production Tool Design**
  - [ ] LangChain `@tool` decorator with explicit docstrings and type annotations.
  - [ ] Pydantic v2 `args_schema` validation for complex parameters.
  - [ ] Returning structured data, artifacts, and multi-modal tool responses.
  - [ ] Context-aware tools: Accessing `InjectedState`, `InjectedToolArg`, and `RunnableConfig` inside tool definitions without exposing them to the LLM schema.

- [ ] **2.2 Chat Model Tool Binding**
  - [ ] Model binding: `model.bind_tools(tools)`.
  - [ ] Forced tool calling (`tool_choice="required"`, `"auto"`, or explicit tool name).
  - [ ] Handling multiple parallel tool calls in a single turn.

- [ ] **2.3 The ToolNode & Exception Handling**
  - [ ] `from langgraph.prebuilt import ToolNode`.
  - [ ] Executing tool calls emitted in `AIMessage.tool_calls`.
  - [ ] Automated error handling: `handle_tool_errors=True` vs custom error formatting callbacks.
  - [ ] Preventing raw system tracebacks from leaking to user or model context.

- [ ] **2.4 ReAct Architectures: Prebuilt vs. Pure Custom**
  - [ ] Prebuilt: `create_react_agent(model, tools, checkpointer=...)`.
  - [ ] Deconstructed Custom ReAct:
    - Building Agent Node + ToolNode + conditional edge loop manually.
    - Implementing custom prompt synthesis, scratchpad management, and stopping conditions.

---

## 📌 Phase 3: Persistence, State Checkpointing & Time Travel

> [!IMPORTANT]
> Persistence is what transforms transient scripts into production applications capable of multi-turn conversations, background recovery, audit trails, and human intervention.

- [ ] **3.1 Checkpointer Mechanics & Internals**
  - [ ] How checkpointers save state snapshots at every super-step.
  - [ ] Structure of a `StateSnapshot`:
    - `values`: Current state payload.
    - `next`: Tuple of next nodes waiting to execute.
    - `config`: Thread ID and checkpoint ID metadata.
    - `parent_config`: Pointer to the preceding checkpoint (enabling tree-based branching).
    - `tasks`: Pending asynchronous tasks and interrupt payloads.

- [ ] **3.2 Checkpointer Implementations**
  - [ ] **Development:** `MemorySaver` (ephemeral in-memory store).
  - [ ] **Local / Embedded:** `SqliteSaver` and `AsyncSqliteSaver`.
  - [ ] **Enterprise Production:** `PostgresSaver` and `AsyncPostgresSaver` (`langgraph-checkpoint-postgres`):
    - Connection pooling (`psycopg_pool`, `asyncpg`).
    - Database migrations and table setup (`checkpointer.setup()`).
    - Row-level isolation and schema multitenancy.

- [ ] **3.3 Thread Management & Multi-Tenancy**
  - [ ] Session isolation via `configurable={"thread_id": "session_123"}`.
  - [ ] Checkpoint namespaces (`checkpoint_ns`) for subgraphs and nested conversations.
  - [ ] Multi-tenant isolation patterns: combining `tenant_id` + `user_id` + `thread_id`.

- [ ] **3.4 State Inspection & Time-Travel Debugging**
  - [ ] Fetching current state: `app.get_state(config)`.
  - [ ] Fetching historical timeline: `list(app.get_state_history(config))`.
  - [ ] Time travel replay: Invoking execution from an earlier historical checkpoint ID.
  - [ ] State forking: Branching a conversation into alternative paths from step $N$.
  - [ ] Manual state modification: `app.update_state(config, {"key": "new_val"}, as_node="specific_node")`.

```mermaid
sequenceDiagram
    participant User
    participant Graph as StateGraph Engine
    participant DB as Postgres Checkpointer

    User->>Graph: invoke(query, thread_id="t-101")
    Graph->>DB: Save Checkpoint 1 (START)
    Graph->>Graph: Run Node: Agent
    Graph->>DB: Save Checkpoint 2 (Tool Call)
    Graph->>Graph: Run Node: Tools
    Graph->>DB: Save Checkpoint 3 (Tool Output)
    Graph->>Graph: Run Node: Agent (Final Answer)
    Graph->>DB: Save Checkpoint 4 (END)
    Graph-->>User: Return response
```

---

## 📌 Phase 4: Human-in-the-Loop (HITL) & Interactive Workflows

- [ ] **4.1 Static Breakpoints**
  - [ ] Configuring `builder.compile(interrupt_before=["tools"], interrupt_after=["agent"])`.
  - [ ] Pausing execution before irreversible actions (e.g., database writes, wire transfers, email dispatch).

- [ ] **4.2 Dynamic Inline Interrupts**
  - [ ] Using the `interrupt(value)` function inside any node.
  - [ ] Emitting payloads to the caller (e.g., asking for confirmation or missing input).
  - [ ] Resuming with user response: `Command(resume={"approved": True, "comment": "Proceed"})`.

- [ ] **4.3 Review & Edit Patterns (Approve / Reject / Edit)**
  - [ ] **Pattern 1: Binary Approval** (Approve $\rightarrow$ execute, Reject $\rightarrow$ cancel).
  - [ ] **Pattern 2: State Editing** (Admin modifies tool arguments in state before approving execution).
  - [ ] **Pattern 3: Feedback Loop** (Reviewer rejects action with correction; model replans).

- [ ] **4.4 Multi-Turn Clarification & Disambiguation**
  - [ ] Pausing the graph to query the user when required parameters are ambiguous.
  - [ ] Maintaining graph state and tool-call context without restarting the workflow.

---

## 📌 Phase 5: Streaming Internals & Real-Time UX

- [ ] **5.1 Streaming Modes & Protocols**
  - [ ] `stream_mode="values"`: Emits complete state snapshots after each super-step.
  - [ ] `stream_mode="updates"`: Emits only the state mutations/deltas produced by each node.
  - [ ] `stream_mode="messages"`: Real-time token-by-token streaming from chat models within nodes, annotated with node names and run IDs.
  - [ ] `stream_mode="custom"`: Emitting custom progress updates from nodes via `StreamWriter` / `get_stream_writer()`.
  - [ ] Compound streaming: combining modes like `stream_mode=["messages", "updates"]`.

- [ ] **5.2 Asynchronous Streaming in Production**
  - [ ] `app.astream(..., stream_mode="messages")`.
  - [ ] Handling LLM token deltas, tool-call chunk assembly, and finish reasons.
  - [ ] Building Server-Sent Events (SSE) endpoints with FastAPI.
  - [ ] Handling client disconnections and task cancellation gracefully.

---

## 📌 Phase 6: Subgraphs, Dynamic Map-Reduce & Multi-Agent Topologies

- [ ] **6.1 Subgraphs & Hierarchical Composition**
  - [ ] Compiling child graphs and embedding them as callable nodes in parent graphs.
  - [ ] State schema mapping:
    - Shared state vs isolated child state schemas.
    - Transforming parent inputs into child formats and synthesizing child results back.
  - [ ] Subgraph checkpointer scoping and namespace nesting.

- [ ] **6.2 Dynamic Parallelism with the `Send` API (Map-Reduce)**
  - [ ] Fan-out execution: Returning `[Send("worker_node", item) for item in items]` from conditional edges.
  - [ ] Dynamic concurrent node execution without hardcoded static branches.
  - [ ] Fan-in aggregation: Collecting and reducing parallel results in an accumulator node.

- [ ] **6.3 Multi-Agent Architecture Patterns**
  - [ ] **Pattern A: Router / Triage Specialist**
    - Single entry classifier routes request to specialized sub-agents (Support vs Sales vs Billing).
  - [ ] **Pattern B: Supervisor / Orchestrator Pattern**
    - Central supervisor LLM selects next worker, delegates sub-tasks, inspects outputs, and iterates until final completion.
  - [ ] **Pattern C: Peer-to-Peer / Decentralized Hand-offs**
    - Agents hand off control directly to other agents via tool calls and routing transitions (Swarm-style).
  - [ ] **Pattern D: Plan-and-Execute (Planner-Replanner)**
    - Planner decomposes objective into a step list.
    - Worker executes task 1.
    - Replanner inspects state and dynamically updates remaining tasks.
  - [ ] **Pattern E: Hierarchical Multi-Agent Teams**
    - Supervisor of Supervisors (e.g., Lead Architect coordinating Research Team + Dev Team + QA Team).

```mermaid
graph TD
    UserQuery[User Objective] --> Supervisor[Supervisor Agent]
    Supervisor -->|Delegate| ResearchAgent[Research Agent]
    Supervisor -->|Delegate| CodeAgent[Coding Agent]
    Supervisor -->|Delegate| SecurityAgent[Security Auditor]
    ResearchAgent -->|Results| Supervisor
    CodeAgent -->|Draft| Supervisor
    SecurityAgent -->|Vulnerabilities| Supervisor
    Supervisor -->|Final Synthesis| FinalAnswer[Final Response]
```

---

## 📌 Phase 7: Advanced Agentic Patterns & Memory Stores

- [ ] **7.1 Reflection, Critic & Self-Correction (Reflexion)**
  - [ ] Generator Node $\rightarrow$ Evaluator Node $\rightarrow$ Validation Check.
  - [ ] Synthesizing critique feedback into prompt context for automated iteration.
  - [ ] SQL self-healing: Run SQL query $\rightarrow$ catch syntax error $\rightarrow$ send traceback to LLM $\rightarrow$ re-execute.
  - [ ] Python code execution sandbox with iterative test-driven debugging.

- [ ] **7.2 Cross-Thread Long-Term Memory (`langgraph.store`)**
  - [ ] Checkpointer (Short-term thread memory) vs. Store (Long-term cross-session memory).
  - [ ] `BaseStore`, `InMemoryStore`, and `PostgresStore`.
  - [ ] Key-Value namespaces: `("users", user_id, "profile")`.
  - [ ] Storing and retrieving episodic memories, user preferences, and facts across different threads.
  - [ ] Semantic vector search over stored memories using custom embedding models.

- [ ] **7.3 Graph Flow Control with `Command`**
  - [ ] Replacing multi-step conditional edges with `Command(update={...}, goto="next_node")`.
  - [ ] Dynamic transitions combined with atomic state mutations.

---

## 📌 Phase 8: Production Engineering, Resilience & Security

- [ ] **8.1 Fault Tolerance & Retry Strategies**
  - [ ] Automatic retry policies on nodes with exponential backoff and jitter.
  - [ ] LLM Fallbacks: Switching from Claude 3.5 Sonnet / GPT-4o to Gemini 1.5 Pro or local models on rate-limit (HTTP 429) or outage (HTTP 5xx).
  - [ ] Circuit breaker patterns for flaky external tool APIs.

- [ ] **8.2 Concurrency, Locking & Race Conditions**
  - [ ] Concurrent updates to the same `thread_id`.
  - [ ] Row-level locking mechanisms in PostgreSQL checkpointer.
  - [ ] Handling race conditions when users send new messages while the graph is actively running.

- [ ] **8.3 Security, Guardrails & Sandboxing**
  - [ ] Defensive input validation using Pydantic schemas.
  - [ ] Prompt injection detection nodes (e.g., Llama-Guard / NeMo Guardrails integration).
  - [ ] Secure code execution: isolating Python tool execution inside Docker containers or sandboxed cloud APIs (e.g., E2B).
  - [ ] PII redaction and credential filtering in state logs and persistence tables.

---

## 📌 Phase 9: Observability, Evaluation & Deterministic Testing

- [ ] **9.1 End-to-End Tracing with LangSmith**
  - [ ] Tracing node latencies, token usage, and graph executions.
  - [ ] Tagging runs with `tags=["prod", "customer-tier-1"]` and custom metadata.
  - [ ] Visualizing nested subgraph executions, tool inputs/outputs, and token streams.
  - [ ] OpenTelemetry (OTel) exporters for Datadog / Grafana Tempo.

- [ ] **9.2 Unit Testing Graphs with Pytest**
  - [ ] Testing individual node functions in total isolation (pure input/output assertions).
  - [ ] Mocking external LLM calls and tool responses using deterministic fixtures.
  - [ ] Testing state transitions and conditional routing without invoking actual model APIs.
  - [ ] Simulating HITL pauses, resumes, and state mutations in automated test suites.

- [ ] **9.3 Evaluation Frameworks (Evals)**
  - [ ] LLM-as-a-judge evaluation of multi-turn agent paths.
  - [ ] Tool selection accuracy, trajectory evaluation, and goal completion benchmarks.
  - [ ] Regression testing suites using LangSmith datasets.

---

## 📌 Phase 10: Production Deployment, Serving & DevOps

- [ ] **10.1 LangGraph Server & LangGraph CLI**
  - [ ] Configuring `langgraph.json`:
    - Specifying dependencies, graphs, environment variables, and Dockerfiles.
  - [ ] Local development with `langgraph dev`.
  - [ ] Interactive state debugging using LangGraph Studio.
  - [ ] LangGraph Cloud / Self-Hosted LangGraph API server.

- [ ] **10.2 Self-Hosted FastAPI Production Service**
  - [ ] Wrapping compiled graphs in asynchronous FastAPI route handlers.
  - [ ] Endpoints for:
    - `POST /runs/stream` (SSE token and event streaming).
    - `POST /threads/{thread_id}/state` (State inspection and modification).
    - `POST /threads/{thread_id}/resume` (Resuming paused HITL executions).
  - [ ] Lifespan management for database connection pools (`asyncpg` / `psycopg`).

- [ ] **10.3 Containerization & Kubernetes Architecture**
  - [ ] Production multi-stage `Dockerfile` with non-root security context.
  - [ ] Scalable background workers (Celery / ARQ / Temporal) for long-running workflows.
  - [ ] Kubernetes manifests: Deployments, ConfigMaps, Secrets, Horizontal Pod Autoscaler (HPA), and readiness/liveness probes.

```mermaid
graph LR
    Client[Web / Mobile Client] -->|HTTP / SSE| API[FastAPI / LangGraph Server Gateway]
    API -->|Read / Write State| PG[(PostgreSQL + pgvector Checkpointer & Store)]
    API -->|Enqueue Jobs| WorkerPool[Async Worker Pool / HPA Pods]
    WorkerPool -->|LLM Calls| Providers[OpenAI / Anthropic / Google Gemini]
    WorkerPool -->|Tool Execution| Tools[APIs / Database / Sandboxes]
    WorkerPool -->|Telemetry| LangSmith[LangSmith / OpenTelemetry]
```

---

## 📌 Phase 11: Real-World Capstone Projects

- [ ] **Capstone 1: Enterprise Multi-Agent Research & Dossier Generator**
  - *Architecture:* Supervisor-Worker pattern with dynamic `Send` fan-out.
  - *Features:* Parallel web scraping, cross-document entity deduplication, citation validation, PDF synthesis, and human approval before final export.

- [ ] **Capstone 2: Self-Healing Autonomous SQL Business Intelligence Agent**
  - *Architecture:* Reflexion / Actor-Critic loop with PostgreSQL checkpointer.
  - *Features:* Introspects DB schema, writes SQL queries, validates AST safety, executes on read-replica, catches syntax errors, self-heals up to 3 times, and generates charts.

- [ ] **Capstone 3: Autonomous SRE Incident Triage & Automated Remediation**
  - *Architecture:* Plan-and-Execute with strict Human-in-the-Loop breakpoints.
  - *Features:* Connects to Prometheus/Datadog logs, diagnoses root cause, formulates remediation plan, pauses for human approval, restarts pods via Kubernetes API, and validates recovery.

- [ ] **Capstone 4: Omnichannel Customer Success Agent with Cross-Thread Memory**
  - *Architecture:* Router + Subgraphs + `langgraph.store` long-term memory.
  - *Features:* Identifies customer, recalls past conversations across sessions, checks CRM records, executes returns via Stripe/Shopify tools, and provides hand-off to human support.

---

## 📂 Recommended Directory Structure for `langgraph_learn`

```text
langgraph_learn/
├── README.md                              <-- Master Roadmap & Curriculum (This file)
├── .env                                  <-- Environment variables (API keys, DB URLs)
├── requirements.txt                      <-- Project dependencies
├── 01_foundations/
│   ├── 01_state_definition.py            <-- TypedDict, Pydantic, Custom Reducers
│   ├── 02_simple_graph.py                <-- Nodes, static edges, START/END
│   └── 03_conditional_routing.py         <-- Dynamic branching, tools_condition
├── 02_tooling_and_react/
│   ├── 01_custom_tools.py                <-- @tool, Pydantic args_schema, InjectedState
│   ├── 02_tool_node_patterns.py          <-- ToolNode error handling
│   └── 03_react_from_scratch.py          <-- Custom ReAct agent loop
├── 03_persistence/
│   ├── 01_sqlite_checkpointer.py         <-- SqliteSaver, thread_id
│   ├── 02_postgres_checkpointer.py       <-- PostgresSaver in production
│   └── 03_time_travel_debugging.py       <-- Replaying & forking historical states
├── 04_human_in_the_loop/
│   ├── 01_static_breakpoints.py          <-- interrupt_before, interrupt_after
│   ├── 02_dynamic_interrupts.py          <-- interrupt() and Command(resume=...)
│   └── 03_review_and_edit_pattern.py     <-- State mutation prior to resumption
├── 05_streaming/
│   ├── 01_streaming_values_and_updates.py
│   ├── 02_streaming_llm_tokens.py        <-- Token-by-token message streaming
│   └── 03_fastapi_sse_server.py          <-- FastAPI Server-Sent Events endpoint
├── 06_multi_agent_architectures/
│   ├── 01_subgraph_hierarchies.py        <-- Encapsulated child graphs
│   ├── 02_map_reduce_send_api.py         <-- Dynamic parallelism with Send()
│   ├── 03_supervisor_pattern.py          <-- Central orchestrator pattern
│   └── 04_peer_to_peer_handoffs.py       <-- Agent swarm hand-offs
├── 07_advanced_patterns/
│   ├── 01_reflection_and_self_healing.py <-- Reflexion loop for code/SQL
│   ├── 02_long_term_memory_store.py      <-- langgraph.store for cross-thread memory
│   └── 03_command_flow_control.py        <-- Dynamic routing via Command
├── 08_production_engineering/
│   ├── 01_retry_policies_and_fallbacks.py
│   ├── 02_guardrails_and_validation.py
│   └── 03_unit_testing_with_pytest/      <-- Node and graph unit tests
└── 09_capstone_projects/
    ├── capstone_01_research_dossier/
    ├── capstone_02_self_healing_sql/
    └── capstone_03_autonomous_sre/
```

---

## 🛠️ Essential Environment Setup

```bash
# 1. Create and activate a Python virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/macOS:
source .venv/bin/activate

# 2. Install core dependencies
pip install --upgrade pip
pip install \
  langgraph \
  langchain-core \
  langchain-openai \
  langchain-anthropic \
  langchain-google-genai \
  langgraph-checkpoint-sqlite \
  langgraph-checkpoint-postgres \
  psycopg[binary,pool] \
  pydantic \
  python-dotenv \
  fastapi \
  uvicorn \
  pytest \
  pytest-asyncio
```

