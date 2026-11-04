# LangGraph Master Curriculum: Zero to Production-Grade Agentic Engineering

> **Target Audience:** Python Engineers, AI/ML Developers, and Enterprise Architects  
> **Goal:** Master stateful, cyclic, multi-agent AI systems using LangGraph — from foundational state machines to fault-tolerant, horizontally scalable production deployments.  
> **Repository Location:** `LEARNING/24_CODE/langgrah/langgraph_learn`

> **How to use this curriculum:** Treat this file as a sequence of build-and-explain milestones, not a list of APIs to memorize. For every topic, write a small runnable example, inspect the graph/state, record what you learned, and add a test before moving on. Start with deterministic fake model/tool functions; add paid or hosted model calls only after the graph behavior is clear.

> **Version note:** LangGraph and LangChain APIs evolve. This roadmap is a learning map, not a promise that every import or hosted deployment command will match every installed release. Pin dependencies for each project, record the versions you used, and compare version-sensitive examples with the current [LangGraph Python documentation](https://docs.langchain.com/oss/python/langgraph/overview) and [LangChain Python documentation](https://docs.langchain.com/oss/python/langchain/overview). In particular, learn the low-level `StateGraph` API directly; use higher-level agent helpers when appropriate, and check the current recommended helper rather than copying an older `create_react_agent` example blindly.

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
  - [ ] Build a minimal ReAct loop with `StateGraph` so the state, tool handoff, routing, and stop condition are explicit.
  - [ ] Compare that graph with the current higher-level LangChain agent helper (`create_agent` in current docs); use the helper when its standard loop fits, and the graph API when you need custom workflow control.
  - [ ] Older tutorials may use `create_react_agent`; check the installed release's migration guidance before adopting that import in a new project.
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

---

## 🎓 How to Study This Roadmap

### The learning loop for every topic

Use this loop throughout the repository. It turns each checkbox into a skill you can demonstrate:

1. **Read one concept** in the current official docs and write a short explanation in your own words.
2. **Draw the flow first.** Mark state entering and leaving each node, decisions, side effects, retries, and terminal paths.
3. **Implement the smallest example** that demonstrates one idea. Prefer deterministic functions before adding an LLM.
4. **Run it and inspect it.** Print/inspect state, graph topology, stream chunks, checkpoints, or traces as appropriate.
5. **Break it deliberately.** Try invalid input, a failed tool, a timeout, a repeated message, a pause/resume, or a retry limit.
6. **Write tests** for the expected path and the failure path. Keep model calls mocked for normal CI.
7. **Write a short lab note:** what the graph does, what surprised you, what state is persisted, known limitations, and how to run the example.
8. **Refactor only after it works.** Extract reusable helpers and compare the custom graph with a high-level agent abstraction.

### Milestone gates

Use these gates to check whether you are ready to advance. A topic is complete when you can explain and demonstrate the behavior without relying on a copied tutorial.

| Gate | You are ready when you can… | Evidence to keep in this repository |
| --- | --- | --- |
| A. Graph basics | Draw a graph, define state, run it, explain each transition, and stop a loop safely. | A tiny graph, topology export, and node/routing tests. |
| B. Tool-using agent | Explain the model/tool boundary, validate tool inputs, and handle a tool error without exposing secrets. | Tool-calling graph with fake tools and tests for valid/invalid calls. |
| C. Durable workflow | Resume the same thread, inspect history, and explain what is and is not persistent. | Persistence lab with a durable local or database checkpointer. |
| D. Human approval | Pause before a side effect, show a useful approval payload, resume safely, and handle rejection/edit. | Approval workflow and tests for approve, reject, and edited arguments. |
| E. Production service | Serve a graph with authentication, bounded work, structured errors, observability, and an operational runbook. | A runnable service, deployment notes, and release checklist. |
| F. Production capstone | Demonstrate measurable quality, recovery, security boundaries, and cost/latency behavior. | Architecture diagram, eval dataset/report, threat model, and demo script. |

### A practical 12-week pace (adjust freely)

This is a suggested sequence, not a deadline. Spend extra time on Python typing, async, or API fundamentals if those are new to you.

| Week | Focus | Build by the end of the week |
| --- | --- | --- |
| 1 | Python typing, async, orchestration mental models | A typed state model and a deterministic workflow diagram. |
| 2 | `StateGraph`, nodes, reducers, routing | A graph with a branch, a loop, validation, and a tested stop condition. |
| 3 | Messages and tools | A small ReAct-style graph with a calculator/search stub and safe tool errors. |
| 4 | Context and structured output | A graph whose configuration/context changes model or policy without putting secrets in state. |
| 5 | Checkpointing and thread lifecycle | A multi-turn graph that survives process restart using a persistent checkpointer. |
| 6 | Interrupts and human review | A pause/approve/reject/edit workflow around a fake irreversible action. |
| 7 | Streaming and API boundary | An async streaming endpoint with disconnect/cancellation handling. |
| 8 | Subgraphs and parallel work | A parent/child graph and a bounded map-reduce workflow. |
| 9 | Memory, retrieval, and context design | A small retrieval workflow with explicit source metadata and memory policy. |
| 10 | Reliability, security, and testing | Retry/fallback rules, access control, prompt-injection cases, and CI tests. |
| 11 | Evals, tracing, performance, and cost | A fixed evaluation set, trace review, and a latency/token/cost baseline. |
| 12 | Deployment and capstone | A deployable service, operational runbook, and recorded demo. |

---

## 🧭 Detailed Learning Path and Hands-On Labs

The phases above describe the subject areas. Use the labs here to turn them into a deliberate progression. Each lab should live in its own directory or notebook/script, include a short `README.md` with run instructions, and avoid relying on hidden state from another exercise.

### Stage 1 — Python and workflow foundations

**Learn:** type annotations and `TypedDict`; `Annotated`; Pydantic validation; exceptions; pure functions; async I/O; cancellation; JSON serialization; environment variables; virtual environments; Git basics; HTTP/API basics.

**Build these exercises:**

- Represent a support request as a typed object, validate it, serialize it, and reject malformed inputs.
- Write a synchronous and asynchronous fake API client; add timeout and cancellation behavior.
- Draw the same use case as a straight-line chain, a branching workflow, and a loop. Explain which control flow each model can represent clearly.
- Separate deterministic policy decisions from model-generated suggestions.

**Completion check:** You can explain why state must be serializable for persistence, why a node should return updates rather than mutate shared state, and why cancellation matters for long-running work.

### Stage 2 — The graph execution model

**Learn:** `StateGraph`, state schema, nodes, edges, `START`/`END`, reducers, super-steps, parallel branches, conditional routing, `Command`, `Send`, and recursion/step limits. Understand that nodes read a state snapshot and return updates; reducer/channel semantics determine how updates are combined.

**Build these exercises:**

- A three-node graph with a deterministic fake classifier and explicit route map.
- A loop that revises a draft until a validation condition passes, with a maximum-attempt counter and a clear terminal fallback.
- A parallel fan-out/fan-in example where workers return independent results and the reducer combines them deterministically.
- A graph inspection artifact (ASCII or Mermaid) committed beside the code.
- A custom reducer exercise that demonstrates what happens when two parallel nodes write the same key. Add a test for the intended merge behavior.

**Completion check:** You can trace an input through every possible route, state which nodes may run concurrently, explain reducer behavior, and show how the graph avoids unbounded recursion.

### Stage 3 — Models, messages, and tools

**Learn:** provider integrations, model configuration, messages, tool schemas, structured output, tool-call/result correlation, tool binding, `ToolNode`, injected runtime/state/configuration, and model/tool error categories. Keep model and provider-specific code behind small adapters so the graph is testable.

**Build these exercises:**

- A no-network fake chat model that returns a tool call on the first pass and a final answer on the next.
- A pure graph that performs the same routing without an LLM; compare the control flow and test both paths.
- Tools with narrow input schemas, bounded arguments, timeouts, authorization checks, and safe output sizes.
- Error cases: malformed arguments, unknown tool, provider timeout, rate limit, permission denied, and tool business-rule rejection.
- A structured-output step that validates the returned object and routes invalid output to a bounded repair path.

**Completion check:** You can distinguish a model decision from an application authorization decision. The model may propose an action; trusted application code validates and authorizes it before execution.

**Agent abstraction guidance:** First build one minimal tool loop yourself so you understand it. Then compare it with the currently recommended high-level agent helper (the current LangChain documentation uses `create_agent`) and with a custom LangGraph graph. Choose based on the control you need; do not add LangGraph complexity to a simple one-turn tool loop without a clear reason.

### Stage 4 — State, context, persistence, and memory

**Learn:** input/internal/output schema boundaries; thread identity; checkpoint lifecycle; state snapshots; checkpointer setup; stores; namespace design; serialization; retention; state migrations; and what should not be stored. Treat conversation history, execution state, durable user memory, and external source-of-truth data as different things.

**Build these exercises:**

- Start a conversation on thread A, resume it, and prove thread B is isolated.
- Persist a workflow in SQLite for local learning; then run it with a PostgreSQL checkpointer in a disposable development database.
- Stop the process after a checkpoint, restart it, and resume. Document where the durable boundary is.
- Inspect history and fork from a prior checkpoint in a controlled example; compare replay with a fresh run.
- Store a user preference separately from thread state and demonstrate explicit tenant/user namespacing.
- Add a retention plan and a data export/delete procedure to the lab notes.

**Rules of thumb:**

- A **checkpointer** stores graph state for a particular thread/run lifecycle; a **store** holds application-defined data that can be shared across threads. They solve related but distinct problems.
- Use stable, opaque thread IDs. Authorize access to a thread on every API request; possession of an ID alone must not grant access.
- Store the minimum data required to resume or audit. Avoid raw credentials, unnecessary PII, giant tool payloads, and derived values that can be recomputed.
- Design state with schema evolution in mind. Persisted checkpoints can outlive a code release; plan compatibility, versioning, migration, or retirement.

### Stage 5 — Human-in-the-loop and side effects

**Learn:** static breakpoints vs dynamic `interrupt()`, resume values, approval payload design, editing, rejection, timeouts/expiry, idempotency, and the fact that a resumed node may execute code again from its start. Keep side effects outside replay-sensitive work where possible.

**Build these exercises:**

- A draft-and-review graph that pauses before sending a mock email.
- Three resume paths: approve, reject, and edit the message/action arguments before approval.
- A delayed approval: persist, close the process, resume later with the same thread ID.
- Duplicate resume/request simulation. Ensure the side effect is idempotent using a stable action key and an application-side record.
- An audit entry recording who approved what, when, and which arguments were authorized.

**Completion check:** No model output can bypass the approval node or directly trigger an irreversible action. Rejection reaches a safe terminal or replanning path. The approval identity is supplied by authenticated application context, not trusted from model text.

### Stage 6 — Streaming and user-facing APIs

**Learn:** stream modes (`updates`, `values`, `messages`, `custom`, and diagnostic modes); event ordering; partial tool-call chunks; async generators; SSE framing; backpressure; client disconnects; cancellation; and how UI events differ from internal state updates. For new code, check the current event-streaming API and its version requirements; older `stream_mode` examples may still be valid but have a different output shape.

**Build these exercises:**

- Stream node progress separately from user-visible assistant text.
- Add a typed event envelope with `run_id`, event type, timestamp, and payload.
- Implement an SSE endpoint that emits a heartbeat or keep-alive when needed, handles disconnects, and does not leak internal prompts or tool secrets.
- Cancel a long-running fake tool call when the client disconnects; verify cleanup.
- Test a stream that ends in a normal result, a graph interrupt, and an error.

**Completion check:** The client can tell progress, answer tokens, an approval request, and a failure apart. The server has explicit limits for run time, output size, concurrency, and cancellation.

### Stage 7 — Subgraphs, parallelism, retrieval, and memory

**Learn:** graph composition, shared vs private state, subgraph input/output mapping, namespace behavior, dynamic fan-out with `Send`, fan-in reducers, concurrency limits, ordering, cancellation, retrieval quality, context construction, citations, and long-term memory policy.

**Build these exercises:**

- A specialist subgraph with a narrow input/output contract and a parent graph that handles orchestration.
- A map-reduce workflow over a variable number of tasks. Set concurrency and item-count limits and handle one worker failure without losing successful results.
- A retrieval lab: load a small document corpus, attach source IDs and metadata, retrieve, answer with citations, and test an unanswerable question.
- A memory lab with explicit rules for what to remember, how to correct stale facts, how to forget a fact, and how to isolate users.
- Compare a supervisor workflow, a router, and a fixed deterministic workflow on the same toy problem. Record latency, cost, quality, and complexity.

**Completion check:** You can justify why a subgraph or multi-agent topology is needed, define its state contract, bound parallel work, and provide evidence that retrieval/citations are grounded in the supplied corpus.

### Stage 8 — Reliability, security, and production operations

**Learn:** retry policy and retryable error classification; exponential backoff and jitter; timeouts; rate limits; circuit breakers; fallbacks; idempotency; compensation; concurrency control; tenant isolation; authentication/authorization; prompt injection; tool sandboxing; secrets; PII handling; database migrations; backup/restore; capacity; graceful shutdown; and incident response.

**Build these exercises:**

- A fake flaky dependency that fails transiently, then succeeds; verify bounded retries and backoff.
- A permanent business-rule failure that must not retry.
- Provider fallback that preserves a common interface and logs which model was used.
- A tool authorization matrix (user role × action × resource) tested independently of the LLM.
- Prompt-injection test cases in user messages and retrieved documents. Demonstrate that untrusted text cannot change authorization policy or reveal secrets.
- A load/cost experiment varying parallelism, model latency, request size, and number of graph steps.
- A runbook covering deploy, rollback, database restore, stuck run inspection, key rotation, and incident escalation.

**Production principle:** Retries are safe only when the operation is safe to repeat. Reads are often retryable; writes may need idempotency keys, deduplication, or a reconciliation step. A graph checkpoint does not by itself provide exactly-once execution of external side effects.

### Stage 9 — Testing, evaluation, and observability

**Learn:** unit vs integration vs end-to-end tests; deterministic fakes; state and route assertions; interrupt/resume tests; trace inspection; datasets; evaluators; regression thresholds; prompt/model version tracking; and production monitoring. Separate checks that must be deterministic from probabilistic quality evaluations.

**Build these exercises:**

- Unit tests for reducers, nodes, validators, policy functions, and route selection.
- Graph integration tests with fake LLMs/tools and a fresh checkpointer per test.
- Regression cases for tool selection, groundedness, format, refusal, task completion, and safe action behavior.
- A small curated evaluation dataset with expected behavior and edge cases; version it with the code.
- Trace metadata that records app version, graph version, model identifier, environment, and request/run ID without logging secrets.
- A dashboard or report for task success, error/interrupt/retry rate, latency percentiles, token/cost use, and human override rate.

**Completion check:** A pull request can detect a broken route or unsafe behavior without calling a real provider. Quality claims include sample size and limitations; one successful demo is not an evaluation.

### Stage 10 — Deployment and release engineering

**Learn:** local graph runner, LangGraph CLI/Agent Server concepts, configuration, deployment options, container builds, process lifecycle, secrets management, database networking, migrations, health checks, autoscaling, queue behavior, API authentication, rate limiting, canary/rollback, and service-level objectives. Decide between a managed LangSmith deployment, self-hosted Agent Server, or your own API/runtime based on operational requirements; verify current product names, features, pricing, and support boundaries in current docs.

**Build these exercises:**

- A minimal `langgraph.json` and local dev run, then a deployment package with explicit graph entry points and locked dependencies.
- A container image running as a non-root user with a health/readiness check and graceful shutdown.
- A staging environment with separate credentials and database from development.
- A release checklist: migrations, smoke checks, dashboards, rollback plan, and a test interrupt/resume after deployment.
- A failure drill: database temporarily unavailable, provider rate-limited, worker restarted mid-run, and an approval resumed after a release.

**Completion check:** Another developer can deploy the project from a clean checkout using documented steps, safely configure secrets, run a smoke test, and roll back without losing track of in-flight work.

---

## 🏗️ Production Readiness Checklist

Use this checklist for every capstone. A “yes” should point to code, a test, a dashboard, or a runbook entry.

### Product and workflow design

- [ ] The workflow has a clear user outcome and a measurable success definition.
- [ ] Deterministic policy and authorization are separate from probabilistic model reasoning.
- [ ] Every loop has a stop condition, maximum attempt/step budget, and failure outcome.
- [ ] Human escalation is designed for ambiguity, high impact, and repeated failure.
- [ ] The system returns a useful partial/fallback result when an optional dependency fails.

### State and data lifecycle

- [ ] State contains only information needed to continue the workflow or satisfy a documented audit requirement.
- [ ] Input, internal state, runtime context, and public output have deliberate boundaries.
- [ ] Thread access is checked against the authenticated tenant/user on every request.
- [ ] Checkpoint/store retention, backup, restore, export, and deletion are documented.
- [ ] Persisted state has a compatibility/versioning plan and size limits.

### Tools and side effects

- [ ] Each tool has a narrow schema, authorization check, timeout, output limit, and error contract.
- [ ] All external writes are reviewed for replay/retry safety and have idempotency or reconciliation where needed.
- [ ] Irreversible/high-impact actions require appropriate approval and leave an audit record.
- [ ] Untrusted content cannot grant permissions or override application policy.
- [ ] Code execution and shell/browser tools run in an explicitly isolated environment when required.

### Reliability and user experience

- [ ] Retries are bounded, jittered where appropriate, and limited to classified transient failures.
- [ ] Provider/tool timeouts, cancellation, and graceful shutdown have been exercised.
- [ ] Rate limits, concurrency, payload size, recursion/step count, and total run duration are bounded.
- [ ] Interrupt/resume and duplicate requests are handled intentionally.
- [ ] Streaming distinguishes progress, answer content, approval requests, and errors.

### Quality, security, and operations

- [ ] Unit and integration tests cover success, failure, retries, and interrupts without real model calls.
- [ ] A versioned evaluation set tracks task success and important safety/quality criteria.
- [ ] Traces and metrics are useful while secrets and unnecessary personal data are excluded.
- [ ] Dependency versions are locked and upgrades are evaluated against regression cases.
- [ ] Alerts, dashboards, service objectives, incident ownership, and rollback steps are documented.

---

## 🧪 Definition of Done for Each Learning Example

Every example should be independently understandable and runnable. Before calling a lab complete, include:

- [ ] A clear problem statement and one-sentence expected behavior.
- [ ] A graph diagram or short explanation of nodes, transitions, and exit paths.
- [ ] Typed state/input/output schemas where useful, with comments for non-obvious reducer semantics.
- [ ] A deterministic default path that does not require API keys.
- [ ] A `.env.example` containing variable names only (never actual keys or database passwords).
- [ ] Exact setup/run instructions and dependency versions.
- [ ] Tests for at least one success path and one meaningful failure/edge case.
- [ ] A note identifying external side effects, persisted data, and security assumptions.
- [ ] A short “what I learned / what I would change for production” section.

---

## 📚 Official References

Use official docs as the source of truth when API details disagree with a tutorial. Start here, then follow links to the relevant concept and reference pages:

- [LangGraph overview and positioning](https://docs.langchain.com/oss/python/langgraph/overview)
- [Graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [Thinking in LangGraph](https://docs.langchain.com/oss/python/langgraph/thinking-in-langgraph)
- [Persistence: checkpointers and stores](https://docs.langchain.com/oss/python/langgraph/persistence)
- [Interrupts and human-in-the-loop](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [Streaming](https://docs.langchain.com/oss/python/langgraph/streaming)
- [Testing graphs](https://docs.langchain.com/oss/python/langgraph/test)
- [LangSmith deployment data plane](https://docs.langchain.com/langsmith/data-plane)
- [LangSmith evaluation concepts](https://docs.langchain.com/langsmith/evaluation)
- [LangChain Learn tutorials](https://docs.langchain.com/oss/python/learn)

Before copying an example, check its Python version, package names, API version, provider model availability, and deployment assumptions. Pin the working combination in the project and revisit it deliberately during upgrades.

