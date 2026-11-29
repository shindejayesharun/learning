"""Phase 1.1 — State Schemas, Channels, Reducers, and Input/Output Separation.

Problem statement:
    Define LangGraph state using TypedDict, Pydantic BaseModel, and dataclasses;
    demonstrate overwrite channels, operator.add, add_messages (including
    deduplication by id and RemoveMessage), custom reducers under parallel writes,
    and input_schema/output_schema boundaries.

Expected behavior:
    Each schema flavor compiles and updates predictably, parallel node writes merge
    deterministically via custom reducers, add_messages updates/deletes by ID, and
    internal-only keys never appear in the public output schema.
"""

from __future__ import annotations

import operator
from collections.abc import Sequence
from dataclasses import dataclass, field
from typing import Annotated, Any, TypedDict

from langchain_core.messages import AIMessage, AnyMessage, HumanMessage, RemoveMessage
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages
from pydantic import BaseModel, Field


# ---------------------------------------------------------------------------
# 1. Custom reducers
# ---------------------------------------------------------------------------
def merge_dicts(left: dict[str, Any] | None, right: dict[str, Any] | None) -> dict[str, Any]:
    """Merge dictionaries without mutating either input."""
    merged = dict(left or {})
    merged.update(right or {})
    return merged


def sliding_window_reducer(max_items: int):
    """Return a reducer that appends new items and keeps only the latest N."""

    def _reduce(left: list[str] | None, right: list[str] | None) -> list[str]:
        combined = list(left or []) + list(right or [])
        return combined[-max_items:]

    return _reduce


# ---------------------------------------------------------------------------
# 2. State representation choices: TypedDict, Pydantic BaseModel, Dataclass
# ---------------------------------------------------------------------------
class ReducerLabState(TypedDict):
    """TypedDict state demonstrating overwrite, append, custom, and message channels."""

    # Default channel: last-write-wins (overwrite)
    status: str
    # Append channel: combines lists across steps and parallel branches
    events: Annotated[list[str], operator.add]
    # Custom dict-merge reducer: safe when parallel nodes write different keys
    metadata: Annotated[dict[str, Any], merge_dicts]
    # Custom bounded window reducer: retains only the last 3 tags
    recent_tags: Annotated[list[str], sliding_window_reducer(3)]
    # Built-in LangGraph message reducer: deduplicates/replaces by ID, supports RemoveMessage
    messages: Annotated[Sequence[AnyMessage], add_messages]


class PydanticTicketState(BaseModel):
    """Pydantic v2 state enforces runtime validation on state inputs/updates."""

    ticket_id: str = Field(min_length=3)
    steps: Annotated[list[str], operator.add] = Field(default_factory=list)


@dataclass
class DataclassCounterState:
    """Standard library dataclass state."""

    count: int = 0
    trail: Annotated[list[str], operator.add] = field(default_factory=list)


# ---------------------------------------------------------------------------
# 3. Input / Internal / Output schema separation
# ---------------------------------------------------------------------------
class CallerInput(TypedDict):
    user_query: str


class InternalPipelineState(TypedDict):
    user_query: str
    internal_secret_score: float  # Hidden from CallerOutput
    internal_notes: Annotated[list[str], operator.add]
    answer: str


class CallerOutput(TypedDict):
    answer: str


def build_reducer_graph():
    """Parallel fan-out graph proving deterministic reducer behavior on shared keys."""

    def start_node(state: ReducerLabState) -> dict[str, Any]:
        return {"status": "started", "events": ["start"], "recent_tags": ["t0"]}

    def branch_billing(state: ReducerLabState) -> dict[str, Any]:
        return {
            "events": ["billing_checked"],
            "metadata": {"billing_ok": True},
            "recent_tags": ["t1", "t2"],
        }

    def branch_inventory(state: ReducerLabState) -> dict[str, Any]:
        return {
            "events": ["inventory_checked"],
            "metadata": {"in_stock": True},
            "recent_tags": ["t3", "t4"],
        }

    def finalize(state: ReducerLabState) -> dict[str, Any]:
        # Replace msg-1 in place via matching id, and delete msg-2 via RemoveMessage.
        return {
            "status": "complete",
            "events": ["finalized"],
            "messages": [
                AIMessage(id="msg-1", content="Updated assistant greeting."),
                RemoveMessage(id="msg-2"),
            ],
        }

    builder = StateGraph(ReducerLabState)
    builder.add_node("start_node", start_node)
    builder.add_node("branch_billing", branch_billing)
    builder.add_node("branch_inventory", branch_inventory)
    builder.add_node("finalize", finalize)

    builder.add_edge(START, "start_node")
    builder.add_edge("start_node", "branch_billing")
    builder.add_edge("start_node", "branch_inventory")
    builder.add_edge("branch_billing", "finalize")
    builder.add_edge("branch_inventory", "finalize")
    builder.add_edge("finalize", END)
    return builder.compile()


def build_pydantic_graph():
    builder = StateGraph(PydanticTicketState)
    builder.add_node("enrich", lambda s: {"steps": [f"validated:{s.ticket_id}"]})
    builder.add_edge(START, "enrich")
    builder.add_edge("enrich", END)
    return builder.compile()


def build_dataclass_graph():
    builder = StateGraph(DataclassCounterState)
    builder.add_node("inc", lambda s: {"count": s.count + 1, "trail": ["incremented"]})
    builder.add_edge(START, "inc")
    builder.add_edge("inc", END)
    return builder.compile()


def build_separated_schema_graph():
    """Hide internal_secret_score and internal_notes from external callers."""

    def analyze(state: InternalPipelineState) -> dict[str, Any]:
        return {
            "internal_secret_score": 0.98,
            "internal_notes": ["classified_priority_high"],
        }

    def respond(state: InternalPipelineState) -> dict[str, Any]:
        return {
            "answer": f"Handled '{state['user_query']}' (internal checks passed).",
        }

    builder = StateGraph(
        InternalPipelineState,
        input_schema=CallerInput,
        output_schema=CallerOutput,
    )
    builder.add_node("analyze", analyze)
    builder.add_node("respond", respond)
    builder.add_edge(START, "analyze")
    builder.add_edge("analyze", "respond")
    builder.add_edge("respond", END)
    return builder.compile()


def main() -> None:
    print("=== 1. TypedDict + Parallel Reducers + add_messages ===")
    reducer_app = build_reducer_graph()
    result = reducer_app.invoke(
        {
            "status": "new",
            "events": [],
            "metadata": {"source": "cli"},
            "recent_tags": [],
            "messages": [
                AIMessage(id="msg-1", content="Initial draft greeting."),
                HumanMessage(id="msg-2", content="Temporary noisy message to remove."),
            ],
        }
    )
    print("status:     ", result["status"])
    print("events:     ", result["events"])
    print("metadata:   ", result["metadata"])
    print("recent_tags:", result["recent_tags"])
    print("messages:   ", [(m.id, m.content) for m in result["messages"]])

    print("\n=== 2. Pydantic BaseModel State ===")
    pyd_app = build_pydantic_graph()
    print(pyd_app.invoke({"ticket_id": "TKT-99"}))

    print("\n=== 3. Dataclass State ===")
    dc_app = build_dataclass_graph()
    print(dc_app.invoke(DataclassCounterState(count=10)))

    print("\n=== 4. Input / Output Schema Separation ===")
    io_app = build_separated_schema_graph()
    public_out = io_app.invoke({"user_query": "Where is my order?"})
    print("Public output only:", public_out)


if __name__ == "__main__":
    main()
