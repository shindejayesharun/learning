Clean run. The loop works exactly as designed — including the deliberate mistake on iteration 1 (`multiply 3×7` instead of `7×3`), which the scripted mock "self-corrects" on iteration 2, demonstrating the observe → re-think cycle.

Here's your Phase 1 lesson, built around the working file:

# Phase 1, Lesson 1: The ReAct Agent Loop From Scratch

**Deliverable:** `scratch_agent.py` — ~200 lines, zero framework dependencies, fully runnable in mock mode (no API key), or live mode with `OPENAI_API_KEY` set.

## The one idea to internalize

Every agent framework on earth — LangGraph, AutoGen, CrewAI — is this loop, plus orchestration sugar:

```
┌─────────────────────────────────────────────┐
│  THINK: LLM reads full message history      │
│         → decides: tool call or final answer │
│            ↓                                 │
│  ACT: execute tool(s), capture observations  │
│            ↓                                 │
│  OBSERVE: append results to history          │
│            ↓                                 │
│  repeat — until final_answer or max_iters    │
└─────────────────────────────────────────────┘
```

Once you see this, multi-agent is no longer mysterious: it's multiple of these loops, with handoff logic between them.

## What's in the file and why

**1. The `Tool` class (validation as the contract)**
Each tool derives its OpenAI function schema *from a Pydantic model* (`AddArgs`, `MultiplyArgs`). This matters more than it looks:
- The LLM sees a real JSON Schema in the prompt, so it generates better-structured calls
- Bad arguments (the model hallucinating a wrong field) raise `ValidationError` — which we return to the LLM **as an observation**, so it self-corrects instead of your pipeline crashing. This pattern (errors-as-observations) is the single most important error-handling idea in agent engineering.

**2. `run_agent()` — the loop itself**
Notice it has exactly two termination guards:
- `final_answer` tool call (the agent *decides* it's done — this is the reliable pattern; never trust "the model will just stop talking")
- `max_iterations` (a hard ceiling — without this, one bad prompt and you're in an infinite loop burning tokens)

Every agent you ever build needs both, always.

**3. `MockLLM` — the underrated skill**
The mock scripts three turns: a parallel tool call, a deliberate mistake + correction, then a final answer. Two reasons this is in the lesson, not just a convenience:
- **You can run and test the entire loop for free**, deterministically, today
- In real projects, this is how you unit-test agents: script the LLM, assert the loop behaves. Non-deterministic integration tests come later; deterministic unit tests around the loop come first. (The bug I hit while writing this — OpenAI's nested `function.name` vs. flat dict shapes between providers — is exactly the kind of thing a mock catches instantly.)

**4. `ResilientLLM` — retries with backoff**
LLM APIs are unreliable network calls. The wrapper treats them like any external dependency: 3 attempts, exponential backoff. In production you'd add circuit breakers and model fallbacks — same discipline you use for microservices.

## Run it yourself

```bash
# Mock mode (free, deterministic):
python scratch_agent.py

# Live mode:
export OPENAI_API_KEY=sk-...
python scratch_agent.py   # same code, real model, real self-correction
```

## Your exercises to finish Phase 1 (do these — don't skip)

1. **Add a third tool** with a non-trivial schema (e.g., `get_exchange_rate(base: str, quote: str)` returning a hardcoded dict). Watch the LLM handle a tool that returns *structured* data.
2. **Break it on purpose:** rename a field in `MultiplyArgs`. Confirm the validation error flows back as an observation and the model recovers. This is the behavior you want to *see* before you trust it in production.
3. **Add a budget:** count cumulative tokens per iteration and raise if it exceeds a limit. Termination guard #3 — you'll reuse this exact pattern constantly.
4. **Extend the mock** with a turn where the LLM calls a nonexistent tool. Confirm the loop survives and reports it. (Already handled via the `Unknown tool` branch — verify it works.)
5. **Stretch goal:** make the loop `async` with `asyncio` — the `ACT` step becomes `await tool.run(...)`. This is a 15-minute change and it's the exact foundation Phase 3 (LangGraph async) builds on.

Do the exercises, then tell me when you're done (or if you hit anything weird) — next lesson is **Phase 1, Part 2: two agents with a structured handoff** (writer → critic), which is your first true multi-agent system and directly previews the supervisor pattern.

