# Lesson 1: Agent-Based AI Systems — Deep Technical Foundation

Level: Senior Python / GenAI Engineer → AI Architect | Theory + Python + LangGraph + Production Design

In this lesson, we'll cover how agent-based systems work internally, how they differ from traditional AI applications, how an agent execution loop operates, and how to implement one using Python and LangGraph.

## 1. Understanding an AI agent technically

An AI agent is a system that uses an AI model to make decisions about actions, execute those actions through permitted interfaces, observe the results, and continue working toward a goal.

A practical agent has six major components.

Logical components of an agent-based system. These may be implemented in one process or distributed services.

### Key components

| Component  | Responsibility                  | Example                     |
| ---------- | ------------------------------- | --------------------------- |
| Goal       | Defines desired outcome         | Compare subsidy schemes     |
| LLM        | Chooses next actions            | Gemini / GPT                |
| Planning   | Decomposes complex tasks        | Search → compare → validate |
| Memory     | Maintains task context          | LangGraph state             |
| Tools      | Interacts with external systems | Search API, PostgreSQL      |
| Controller | Manages execution               | LangGraph, Python loop      |

The important distinction is that the LLM is not the entire agent. The surrounding application provides execution, state, permissions, persistence, and reliability.

## 2. LLM vs RAG vs Workflow vs Agent vs Multi-Agent

These architectures solve different problems.

A. Simple LLM

Prompt

LLM

Answer

No external retrieval or action is required.

B. RAG system

Question

Retrieve

LLM

Answer

Retrieval supplies relevant external information to the model.

C. Deterministic workflow

Extract

Transform

Validate

Store

Application code defines the steps and transitions.

D. Agentic execution

Goal

LLM decision

Tool → Observe → Repeat

Result

The model dynamically chooses the next permitted action based on observations.

### Detailed comparison

| Capability             | LLM         | RAG        | Workflow     | Agent           |
| ---------------------- | ----------- | ---------- | ------------ | --------------- |
| Generate text          | Yes         | Yes        | Optional     | Yes             |
| External knowledge     | Prompt only | Retrieval  | Configurable | Via tools       |
| Dynamic tool selection | No          | Usually no | Code-defined | Yes             |
| Multi-step decisions   | Limited     | Limited    | Predefined   | Dynamic         |
| Execution loop         | No          | Usually no | Optional     | Common          |
| Persistent state       | Optional    | Optional   | Optional     | Often important |
| Operational complexity | Low         | Medium     | Medium       | High            |

A multi-agent system extends the agent approach by introducing specialist agents and a coordination mechanism.

Architectural principle: Do not use agents when a deterministic workflow can solve the problem reliably. Agent autonomy introduces latency, cost, nondeterminism, and additional failure modes.

## 3. How an agent execution loop works

The most important concept is the Reason → Act → Observe cycle, commonly associated with ReAct.

The model decides whether to call a tool or finish. The application executes approved tools and returns their results to the model.

### Example execution trace

User request:

> Find the government agriculture subsidy applicable to farmers with less than two hectares of land.

| Step | Model decision              | Application behavior                |
| ---- | --------------------------- | ----------------------------------- |
| 1    | Search agriculture policies | Calls policy search tool            |
| 2    | Read retrieved documents    | Returns relevant policy excerpts    |
| 3    | Identify missing location   | Requests state/district information |
| 4    | Compare eligibility rules   | Runs eligibility checks             |
| 5    | Produce sourced answer      | Validates and returns response      |

The system may stop at step 3 until the user supplies information. It should not invent missing eligibility data.

### Agent termination conditions

A production agent must stop when:

- The goal is completed.
- Required information is missing.
- Maximum iterations are reached.
- A cost or token budget is exhausted.
- A tool repeatedly fails.
- A security policy blocks an action.
- Human approval is required.

Without termination controls, an agent can repeatedly call tools or get stuck in a loop.

## 4. Build an agent from scratch using Python

We'll first build a minimal agent without LangChain or LangGraph. This helps you understand what frameworks automate.

### Project structure

```
basic-agent/
├── main.py
├── tools.py
├── agent.py
├── requirements.txt
└── .env
```

### Step 1 — Install dependencies

```
uv init basic-agent
cd basic-agent

uv add openai python-dotenv
```

The example uses an OpenAI-compatible tool-calling interface. You can apply the same design with Gemini or another provider using its supported SDK.

### Step 2 — Define tools

`tools.py`

```
POLICIES = {    "agriculture": [        {            "id": "POL-001",            "title": "Small Farmer Support",            "max_land_hectares": 2,            "active": True,        },        {            "id": "POL-002",            "title": "General Agriculture Support",            "max_land_hectares": 10,            "active": True,        },    ]}def search_policies(category: str) -> dict:    return {        "policies": POLICIES.get(            category.lower(), []        )    }def check_eligibility(    policy_id: str,    land_hectares: float,) -> dict:    for policies in POLICIES.values():        for policy in policies:            if policy["id"] == policy_id:                eligible = (                    policy["active"]                    and 0 <= land_hectares                    <= policy["max_land_hectares"]                )                return {                    "policy_id": policy_id,                    "eligible": eligible,                    "reason": (                        "Land-size condition satisfied"                        if eligible                        else "Land-size condition not satisfied"                    ),                }    return {"error": "Policy not found"}
```

This is an illustrative in-memory dataset, not real government policy data. The eligibility result evaluates only the sample land-size rule.

### Step 3 — Register tool schemas

The model needs a machine-readable description of available tools.

`agent.py`

```
import json                "government policies"            ),            "parameters": {                "type": "object",                "properties": {                    "category": {                        "type": "string"                    }                },                "required": ["category"],                "additionalProperties": False,            },        },    },    {        "type": "function",        "function": {            "name": "check_eligibility",            "description": (                "Check a sample policy's "                "land-size eligibility rule"            ),            "parameters": {                "type": "object",                "properties": {                    "policy_id": {                        "type": "string"                    },                    "land_hectares": {                        "type": "number"                    },                },                "required": [                    "policy_id",                    "land_hectares",                ],                "additionalProperties": False,            },        },    },]TOOL_FUNCTIONS = {    "search_policies": search_policies,    "check_eligibility": check_eligibility,}
```

Notice that there are two distinct layers:

1. `TOOLS` tells the model what functions are available.
2. `TOOL_FUNCTIONS` maps permitted function names to actual Python implementations.

The model does not directly execute arbitrary Python code.

### Step 4 — Implement the agent loop

Add this to `agent.py`:

```
def run_agent(        )        message = response.choices[0].message        messages.append(            message.model_dump(exclude_none=True)        )        if not message.tool_calls:            return message.content or "No response"        for tool_call in message.tool_calls:            name = tool_call.function.name            try:                arguments = json.loads(                    tool_call.function.arguments                )                function = TOOL_FUNCTIONS.get(name)                if function is None:                    raise ValueError(                        f"Unknown tool: {name}"                    )                result = function(**arguments)            except (                ValueError,                TypeError,                json.JSONDecodeError,            ) as exc:                result = {                    "error": str(exc)                }            messages.append(                {                    "role": "tool",                    "tool_call_id": tool_call.id,                    "content": json.dumps(result),                }            )    return "Agent stopped: maximum steps reached."
```

### Step 5 — Run the agent

`main.py`

```
from agent import run_agentquery = (    "Find agriculture policies and check "    "eligibility for a farmer with "    "1.5 hectares of land.")result = run_agent(query)print(result)
```

Run:

```
uv run main.py
```

### What happens internally?

An illustrative trace might look like:

```
USER:
Find agriculture policies for 1.5 hectares.

AGENT:
Tool call -> search_policies
Arguments -> {"category": "agriculture"}

TOOL:
Returns POL-001 and POL-002.

AGENT:
Tool call -> check_eligibility
Arguments:
{
  "policy_id": "POL-001",
  "land_hectares": 1.5
}

TOOL:
{
  "policy_id": "POL-001",
  "eligible": true,
  "reason": "Land-size condition satisfied"
}

AGENT:
The farmer satisfies the sample land-size
condition for POL-001. Other eligibility
requirements have not been evaluated.
```

The exact tool sequence may vary because the model selects actions dynamically.

### Limitations of this implementation

This is a learning example, not production-ready. It lacks durable memory, strong schema validation, tool timeouts, user authorization, audit logging, and comprehensive failure handling.

A real system should validate model-generated arguments using Pydantic or JSON Schema, enforce permissions inside tools, and avoid exposing raw internal exceptions.

## 5. Implement the same agent using LangGraph

LangGraph provides graph execution, state management, conditional routing, and integrations for persistence and human review.

### Install

```
uv add langgraph langchain-openai
```

### Complete minimal LangGraph example

```
from typing import Annotated, TypedDictdef route_tools(state: AgentState):    last_message = state["messages"][-1]    if last_message.tool_calls:        return "tools"    return END# 6. Build graphbuilder = StateGraph(AgentState)builder.add_node("agent", agent_node)builder.add_node(    "tools",    ToolNode(tools),)builder.add_edge(START, "agent")builder.add_conditional_edges(    "agent",    route_tools,    {        "tools": "tools",        END: END,    },)builder.add_edge("tools", "agent")graph = builder.compile()# 7. Executeresult = graph.invoke(    {        "messages": [            HumanMessage(                content=(                    "Calculate total cost of "                    "15 products priced at 250 each."                )            )        ]    },    config={        "recursion_limit": 10    },)print(result["messages"][-1].content)
```

Expected result:

```
Total cost = 15 × 250 = 3750
```

### Understanding the graph

Agent → Tool → Agent loop with conditional termination

### Important LangGraph concepts

State

```
class AgentState(TypedDict):    messages: Annotated[        list[AnyMessage],        add_messages,    ]
```

The `messages` field stores conversation messages and tool observations.

`add_messages` is a reducer that merges new messages into existing state instead of replacing the entire list.

Node

```
def agent_node(state):    response = llm.invoke(state["messages"])    return {"messages": [response]}
```

A node receives graph state and returns a state update.

Conditional edge

```
builder.add_conditional_edges(    "agent",    route_tools,)
```

A conditional edge determines the next node based on the current state.

ToolNode

```
ToolNode(tools)
```

This executes model-requested tools, returns their results as tool messages, and supports multiple tool calls.

Recursion limit

```
config={"recursion_limit": 10}
```

This limits graph execution steps. It is not the same as limiting the number of LLM calls or enforcing a monetary budget. A production system should track those separately.

## 6. Architecture: Production-grade agent service

For a production application, separate the API layer, orchestration layer, tool execution, memory, and observability.

### Suggested responsibilities

| Layer         | Production responsibility                     |
| ------------- | --------------------------------------------- |
| FastAPI       | Authentication, request validation, streaming |
| LangGraph     | State transitions and agent orchestration     |
| LLM adapter   | Model selection, retries, token usage         |
| Tool executor | Validated and authorized external actions     |
| PostgreSQL    | Durable state and structured records          |
| Redis         | Cache, locks, short-lived coordination        |
| Milvus        | Vector retrieval                              |
| Observability | Traces, metrics, errors, cost tracking        |

For long-running jobs, introduce a queue and worker execution model. Do not keep a normal HTTP request open indefinitely.

### Example FastAPI integration

```
from fastapi import FastAPIfrom pydantic import BaseModel, Fieldapp = FastAPI()class AgentRequest(BaseModel):    query: str = Field(min_length=1)    thread_id: str@app.post("/agent/run")async def run_agent_api(request: AgentRequest):    result = await graph.ainvoke(        {            "messages": [                HumanMessage(content=request.query)            ]        },        config={            "configurable": {                "thread_id": request.thread_id            },            "recursion_limit": 10,        },    )    return {        "response": result["messages"][-1].content    }
```

This endpoint assumes the compiled graph is available in the module.

Passing `thread_id` alone does not enable persistence. To resume a conversation across requests, compile the graph with a configured checkpointer, such as a PostgreSQL-backed implementation.

In a multi-tenant system, derive or authorize thread ownership using the authenticated user identity. Never trust a client-supplied thread ID without access checks.

## 7. Agent execution strategies

Different agent systems use different execution patterns.

1\. ReAct agent

Choose action → Execute → Observe → Repeat

Best for dynamic search, troubleshooting, and interactive tasks.

2\. Plan-and-execute agent

Create plan → Execute tasks → Replan if necessary

Best for long, multi-step research or report generation.

3\. Reflection-based agent

Generate → Critique → Revise

Best for quality-sensitive outputs, provided revision loops are bounded.

4\. Supervisor multi-agent

Supervisor → Specialist agents → Aggregate

Best for complex tasks requiring separate capabilities and controlled delegation.

### Trade-offs

| Strategy         | Latency     | Complexity | Main risk              |
| ---------------- | ----------- | ---------- | ---------------------- |
| ReAct            | Variable    | Medium     | Excessive tool calls   |
| Plan-and-execute | Medium–High | High       | Incorrect initial plan |
| Reflection       | High        | Medium     | Unnecessary revisions  |
| Multi-agent      | Often high  | Very high  | Coordination overhead  |

A hybrid architecture is often best: deterministic workflow steps for predictable operations, with agentic decisions only where flexibility is necessary.

## 8. Failure handling and reliability

A production agent must be designed for partial failure.

Consider an agent calling a policy API.

```
Agent
  |
  +-- Policy Search API
         |
         +-- Success → Continue
         |
         +-- Timeout → Retry if safe
         |
         +-- 429 → Backoff / respect Retry-After
         |
         +-- 401/403 → Stop / permission failure
         |
         +-- Invalid response → Validation failure
         |
         +-- Repeated failure → Fallback or stop
```

### Critical safeguards

| Risk                        | Mitigation                                |
| --------------------------- | ----------------------------------------- |
| Infinite tool loop          | Step limits and progress checks           |
| Hallucinated tool arguments | Schema validation                         |
| Unauthorized access         | RBAC/ABAC at execution boundary           |
| Prompt injection            | Treat retrieved/tool content as untrusted |
| Duplicate external action   | Idempotency keys                          |
| Tool timeout                | Deadlines and bounded retries             |
| Excessive cost              | Token and tool-call budgets               |
| Sensitive data leakage      | PII controls and output filtering         |
| Incorrect answer            | Evidence validation and evaluation        |

Important: Tool outputs are untrusted data. A malicious document might instruct the model to ignore its system instructions or reveal secrets. The application must enforce permissions independently of what the model says.

## 9. Performance and cost engineering

An agent may make multiple LLM calls, which changes latency and cost compared with a single-call RAG application.

A useful approximate latency model is:

\\[ T\_{\text{total}} \approx \sum\_{i=1}^{N} T\_{\text{LLM},i} + \sum\_{j=1}^{M} T\_{\text{tool},j} + T\_{\text{orchestration}} \\]

For sequential execution, this approximation is useful. Parallel calls may reduce wall-clock latency, so total latency is not always the sum of every individual call.

### Illustrative example

Suppose an agent performs:

- Three LLM calls at 800 ms each.
- Two sequential tool calls at 300 ms each.
- Orchestration overhead of 100 ms.

Then:

\\[ T = (3 \times 800) + (2 \times 300) + 100 \\]

Estimated end-to-end latency

# 3.1 seconds

LLM 2.4s

Tools 0.6s

Other 0.1s

Hypothetical timings for understanding the latency budget, not measured benchmark results.

### Optimization techniques

- Use small models for simple routing decisions.
- Avoid planning for trivial tasks.
- Cache safe, reusable retrieval results.
- Execute independent tools concurrently.
- Limit retrieved context and tool output size.
- Use deterministic validators where possible.
- Set explicit time and cost budgets.
- Track p50, p95, p99 latency and cost per successful task.

## 10. Interview questions — Senior/Lead level

Q1. What is an AI agent?

An AI agent is a goal-oriented system that uses a model to select actions, execute approved tools, observe results, and dynamically continue or terminate. The application controls state, permissions, and execution.

Q2. What is the difference between RAG and an agent?

RAG retrieves external information to improve generation. An agent dynamically chooses actions and tools. RAG can be one capability inside an agent.

Q3. Why use LangGraph instead of a Python loop?

A Python loop is sufficient for simple agents. LangGraph becomes valuable for stateful graphs, conditional routing, persistence, interrupts, subgraphs, and complex orchestration.

Q4. How do you prevent infinite agent loops?

Use graph step limits, explicit completion criteria, repeated-action detection, token and cost budgets, deadlines, and fallback policies.

Q5. How do you handle agent memory?

Maintain working context in graph state, persist execution checkpoints, and store durable user or task memories separately. Apply retrieval policies, tenant isolation, and retention controls.

Q6. What is the difference between tool calling and MCP?

Tool calling is the mechanism by which a model requests a function or action. MCP is a protocol for exposing tools, resources, and prompts to compatible clients. MCP tools can be used through model tool calling.

Q7. How do you evaluate an agent?

Measure task success, tool selection accuracy, argument correctness, trajectory quality, safety violations, latency, cost, and recovery from failures. Use test datasets and execution traces rather than only checking the final text.

Q8. When should you avoid agents?

Avoid unnecessary agents when requirements are deterministic, the workflow is fixed, strict reproducibility is required, or a simpler service can achieve the same result more reliably.

## 11. Practical exercise — Design your first agent

Imagine you're building an Employee Reimbursement Assistant.

A user asks:

> Check my travel reimbursement eligibility, calculate the approved amount, and submit it if permitted.

The system has three tools:

```
get_employee_policy(employee_id)calculate_reimbursement(amount, category)submit_reimbursement(employee_id, amount)
```

Your design must consider policy retrieval, eligibility checks, authorization, duplicate submissions, human approval, and failure recovery.

Implementation checklist

0 of 6 completed

Identify which steps should be deterministic and which need an LLM

Define tool input/output schemas and permission checks

Design the agent state and execution loop

Add maximum-step and timeout controls

Define approval and idempotency rules before submission

Explain how to recover from a tool failure

Build the reimbursement agent&#x20;

## 12. Lesson 1 summary

You should now be able to explain the complete agent execution cycle, implement a basic tool-calling agent, build a LangGraph agent loop, and distinguish agentic execution from traditional RAG and deterministic workflows.

The most important architectural lesson is:

An LLM makes decisions, but the application must own execution, permissions, state, reliability, and safety.

For Lesson 2, we'll go much deeper into planning algorithms, including ReAct, plan-and-execute, hierarchical task decomposition, dynamic replanning, reflection, planning state schemas, and production implementations.

Continue to Lesson 2 — Planning Explain LangGraph execution line by line