"""Phase 1.3 & 1.4 — Conditional Routing, Bounded Loops, Recursion Limit & tools_condition.

Problem statement:
    Route requests dynamically using add_conditional_edges, implement a bounded
    draft-validate-revise cycle, verify GraphRecursionError protection via
    recursion_limit, and inspect prebuilt tools_condition routing.

Expected behavior:
    Requests route cleanly to billing/technical/escalate branches, cyclic revision
    converges within max_attempts, an intentionally non-converging run raises
    GraphRecursionError at the configured recursion_limit, and tools_condition
    routes AIMessage(tool_calls=[...]) to "tools" and plain AIMessage to "__end__".
"""

from __future__ import annotations

import operator
from collections.abc import Sequence
from typing import Annotated, Any, Literal, TypedDict

from langchain_core.messages import AIMessage, AnyMessage, HumanMessage
from langgraph.errors import GraphRecursionError
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages
from langgraph.prebuilt import tools_condition


class SupportLoopState(TypedDict):
    ticket_text: str
    category: Literal["billing", "technical", "escalate"]
    draft: str
    attempts: int
    max_attempts: int
    force_infinite_loop: bool
    history: Annotated[list[str], operator.add]
    final_status: str


def classify_ticket(state: SupportLoopState) -> dict[str, Any]:
    text = state["ticket_text"].lower()
    if "lawsuit" in text or "security breach" in text:
        category: Literal["billing", "technical", "escalate"] = "escalate"
    elif any(k in text for k in ("invoice", "refund", "charge")):
        category = "billing"
    else:
        category = "technical"
    return {"category": category, "history": [f"classified:{category}"]}


def route_by_category(state: SupportLoopState) -> str:
    return state["category"]


def handle_billing(state: SupportLoopState) -> dict[str, Any]:
    return {"history": ["handled_by:billing"]}


def handle_technical(state: SupportLoopState) -> dict[str, Any]:
    return {"history": ["handled_by:technical"]}


def handle_escalation(state: SupportLoopState) -> dict[str, Any]:
    return {
        "final_status": "escalated_to_human",
        "history": ["handled_by:escalation_desk"],
    }


def draft_response(state: SupportLoopState) -> dict[str, Any]:
    attempt = state["attempts"] + 1
    if state.get("force_infinite_loop") or attempt == 1:
        draft = "Draft without reference code"
    else:
        draft = f"[REF-100] Response for {state['category']}: {state['ticket_text']}"
    return {
        "attempts": attempt,
        "draft": draft,
        "history": [f"draft_attempt_{attempt}"],
    }


def route_after_draft(state: SupportLoopState) -> Literal["revise", "complete", "fallback"]:
    """Conditional edge enforcing both quality check and loop budget."""
    if "[REF-100]" in state["draft"]:
        return "complete"
    if not state.get("force_infinite_loop") and state["attempts"] >= state["max_attempts"]:
        return "fallback"
    return "revise"


def mark_complete(state: SupportLoopState) -> dict[str, Any]:
    return {"final_status": "ready", "history": ["status:ready"]}


def mark_fallback(state: SupportLoopState) -> dict[str, Any]:
    return {"final_status": "needs_human_review", "history": ["status:fallback"]}


def build_routing_graph():
    builder = StateGraph(SupportLoopState)
    builder.add_node("classify", classify_ticket)
    builder.add_node("billing", handle_billing)
    builder.add_node("technical", handle_technical)
    builder.add_node("escalate", handle_escalation)
    builder.add_node("draft_response", draft_response)
    builder.add_node("mark_complete", mark_complete)
    builder.add_node("mark_fallback", mark_fallback)

    builder.add_edge(START, "classify")
    builder.add_conditional_edges(
        "classify",
        route_by_category,
        {
            "billing": "billing",
            "technical": "technical",
            "escalate": "escalate",
        },
    )
    builder.add_edge("billing", "draft_response")
    builder.add_edge("technical", "draft_response")
    builder.add_edge("escalate", END)

    builder.add_conditional_edges(
        "draft_response",
        route_after_draft,
        {
            "revise": "draft_response",
            "complete": "mark_complete",
            "fallback": "mark_fallback",
        },
    )
    builder.add_edge("mark_complete", END)
    builder.add_edge("mark_fallback", END)
    return builder.compile()


# ---------------------------------------------------------------------------
# Minimal tools_condition demo (Phase 1.3 preview of Phase 2)
# ---------------------------------------------------------------------------
class ToolRoutePreviewState(TypedDict):
    messages: Annotated[Sequence[AnyMessage], add_messages]


def fake_agent_step(state: ToolRoutePreviewState) -> dict[str, Any]:
    last = state["messages"][-1]
    if "need_tool" in str(last.content):
        return {
            "messages": [
                AIMessage(
                    content="",
                    tool_calls=[{"name": "lookup_order", "args": {"id": "1"}, "id": "call_1"}],
                )
            ]
        }
    return {"messages": [AIMessage(content="Direct answer without tools.")]}


def build_tools_condition_preview():
    builder = StateGraph(ToolRoutePreviewState)
    builder.add_node("agent", fake_agent_step)
    builder.add_node("tools", lambda s: {"messages": [AIMessage(content="Tool executed stub.")]})
    builder.add_edge(START, "agent")
    # tools_condition returns "tools" when last AIMessage has tool_calls, else "__end__"
    builder.add_conditional_edges("agent", tools_condition)
    builder.add_edge("tools", END)
    return builder.compile()


def main() -> None:
    app = build_routing_graph()

    print("=== 1. Billing Route + Self-Correcting Loop ===")
    res1 = app.invoke(
        {
            "ticket_text": "Please refund duplicate invoice",
            "category": "billing",
            "draft": "",
            "attempts": 0,
            "max_attempts": 3,
            "force_infinite_loop": False,
            "history": [],
            "final_status": "",
        }
    )
    print("final_status:", res1["final_status"], "| attempts:", res1["attempts"], "| history:", res1["history"])

    print("\n=== 2. Escalation Branch ===")
    res2 = app.invoke(
        {
            "ticket_text": "Potential security breach reported",
            "category": "technical",
            "draft": "",
            "attempts": 0,
            "max_attempts": 3,
            "force_infinite_loop": False,
            "history": [],
            "final_status": "",
        }
    )
    print("final_status:", res2["final_status"], "| history:", res2["history"])

    print("\n=== 3. Recursion Limit Safety Guard ===")
    try:
        app.invoke(
            {
                "ticket_text": "Broken login button",
                "category": "technical",
                "draft": "",
                "attempts": 0,
                "max_attempts": 3,
                "force_infinite_loop": True,
                "history": [],
                "final_status": "",
            },
            config={"recursion_limit": 6},
        )
    except GraphRecursionError as exc:
        print("Caught GraphRecursionError as expected:", type(exc).__name__)

    print("\n=== 4. Prebuilt tools_condition Preview ===")
    preview = build_tools_condition_preview()
    out_tool = preview.invoke({"messages": [HumanMessage(content="need_tool")]})
    out_direct = preview.invoke({"messages": [HumanMessage(content="hello")]})
    print("With tool call:   ", out_tool["messages"][-1].content)
    print("Without tool call:", out_direct["messages"][-1].content)


if __name__ == "__main__":
    main()
