# Phase 0 — Prerequisites & Foundational Mental Models

This folder covers **Phase 0 (0.1–0.3)** and **Stage 1** from the master [README.md](../README.md).
Every example runs **100% deterministically without API keys**.

## Files in This Folder

1. [`01_typing_and_pydantic.py`](./01_typing_and_pydantic.py) — Covers `TypedDict` (inheritance, `total=False`), `Annotated` metadata (how LangGraph reads reducer hints), Pydantic v2 validation & JSON serialization, and functional state updates vs. in-place mutation.
2. [`02_async_and_cancellation.py`](./02_async_and_cancellation.py) — Covers sync vs. `async`/`await` fake API clients, `asyncio.gather()`, async generators (`async for`), timeouts (`asyncio.wait_for`), and graceful task cancellation (`CancelledError`).
3. [`03_orchestration_mental_models.py`](./03_orchestration_mental_models.py) — Implements one support-ticket workflow as a **Linear Chain**, a **Conditional Router**, and a **Cyclic FSM Loop** (with `max_attempts` and deterministic policy guardrails), plus inspects installed LangGraph ecosystem packages (`0.3`).
4. [`test_prerequisites.py`](./test_prerequisites.py) — Pytest suite verifying happy paths, validation errors, timeout/cancellation, immutability, and bounded loop exit conditions.

## Mental Model: Chain vs. Router vs. Cyclic Graph

```text
1) Linear Chain (DAG):
   [Parse] --> [Classify] --> [Draft]

2) Conditional Router:
   [Parse] --> [Classify] --(billing)--> [Billing Handler]
                          --(tech)-----> [Tech Handler]

3) Cyclic FSM Loop (LangGraph mental model):
   [Draft] <--> [Policy & Quality Validator] --(pass OR max_attempts)--> [Final Output]
```

- **State ($S_t$):** Serializable snapshot passed into a node.
- **Node ($f(S_t, A) \to \Delta S$):** Pure/focused state transformer returning only updated keys (not mutating shared state in place).
- **Edge / Router:** Control-flow transition deciding the next node based on the new state.
- **Channel / Reducer:** Rule (`overwrite` vs. `append` via `Annotated`) combining updates into $S_{t+1}$.

## Setup & Run Commands

From `LEARNING/24_CODE/langgrah/langgraph_learn`:

```powershell
# Activate the virtual environment
.\.venv\Scripts\Activate.ps1

# Run each script
python 00_prerequisites/01_typing_and_pydantic.py
python 00_prerequisites/02_async_and_cancellation.py
python 00_prerequisites/03_orchestration_mental_models.py

# Run tests
pytest 00_prerequisites/test_prerequisites.py -v
```

## Side Effects, Persistence & Security Notes

- **External side effects:** None — all network/API calls are simulated with deterministic fake functions.
- **Persisted data:** None — state lives only in Python memory during execution.
- **Security assumption:** Input validation (`SupportRequest`) and deterministic policy checks (`enforce_refund_policy`) run independently of any model-generated text so untrusted text cannot authorize restricted actions.

## Completion Check (Before Moving to `01_foundations`)

Can you explain in your own words:
1. Why LangGraph state must be JSON/checkpoint-serializable?
2. Why nodes return partial state update dicts instead of mutating shared state in place?
3. Why `Annotated[list[str], reducer_fn]` needs `Annotated` instead of plain `list[str]`?
4. Why async cancellation matters for streaming/long-running graph steps?
5. What a cyclic FSM with a `max_attempts` guard can express that a linear chain cannot?
