"""Phase 1.2, 1.3 (static/parallel), & 1.4 — Nodes, Edges, Config, Inspection & Execution.

Problem statement:
    Build a deterministic StateGraph combining sync and async nodes, static
    fan-out/fan-in edges, RunnableConfig metadata injection, ASCII/Mermaid
    graph inspection, and invoke/ainvoke/batch execution.

Expected behavior:
    Parallel sync/async nodes enrich the state concurrently, aggregate deterministically,
    read configurable settings without storing secrets in state, and export valid
    ASCII and Mermaid diagrams.
"""

from __future__ import annotations

import asyncio
import operator
from typing import Annotated, Any, TypedDict

from langchain_core.runnables import RunnableConfig
from langgraph.graph import END, START, StateGraph


class OrderEnrichmentState(TypedDict):
    """State for an order-lookup workflow with parallel enrichment."""

    order_id: str
    requester_role: str
    checks: Annotated[list[str], operator.add]
    summary: str


def ingest_order(state: OrderEnrichmentState, config: RunnableConfig) -> dict[str, Any]:
    """Sync node reading runtime configuration (tags/configurable) cleanly."""
    configurable = config.get("configurable", {})
    role = str(configurable.get("requester_role", "viewer"))
    return {
        "requester_role": role,
        "checks": [f"ingested:{state['order_id']}:role={role}"],
    }


async def check_fraud_async(state: OrderEnrichmentState) -> dict[str, Any]:
    """Async node simulating a non-blocking external risk lookup."""
    await asyncio.sleep(0.01)
    return {"checks": ["fraud_score=low"]}


def check_shipping_sync(state: OrderEnrichmentState) -> dict[str, Any]:
    """Sync node running in parallel with check_fraud_async."""
    return {"checks": ["shipping=in_transit"]}


def summarize_order(state: OrderEnrichmentState) -> dict[str, Any]:
    """Fan-in node combining parallel check results."""
    joined = ", ".join(sorted(state["checks"]))
    return {
        "summary": f"Order {state['order_id']} ({state['requester_role']}): {joined}",
    }


def build_enrichment_graph():
    """Construct and compile the fan-out/fan-in StateGraph."""
    builder = StateGraph(OrderEnrichmentState)
    builder.add_node("ingest", ingest_order)
    builder.add_node("fraud", check_fraud_async)
    builder.add_node("shipping", check_shipping_sync)
    builder.add_node("summarize", summarize_order)

    builder.add_edge(START, "ingest")
    builder.add_edge("ingest", "fraud")
    builder.add_edge("ingest", "shipping")
    builder.add_edge("fraud", "summarize")
    builder.add_edge("shipping", "summarize")
    builder.add_edge("summarize", END)
    return builder.compile()


async def main() -> None:
    app = build_enrichment_graph()

    print("=== 1. Graph Inspection (ASCII & Mermaid) ===")
    graph_view = app.get_graph()
    try:
        print(graph_view.draw_ascii())
    except ImportError as exc:
        print(f"[ASCII skipped: optional dependency missing -> {exc}]")
    print("\n--- Mermaid ---")
    print(graph_view.draw_mermaid())

    print("=== 2. Async Execution (ainvoke) with RunnableConfig ===")
    res_async = await app.ainvoke(
        {"order_id": "ORD-501", "requester_role": "unknown", "checks": [], "summary": ""},
        config={"configurable": {"requester_role": "support_agent"}, "tags": ["phase1"]},
    )
    print("ainvoke summary:", res_async["summary"])

    print("\n=== 3. Batch Execution (abatch) ===")
    batch_inputs = [
        {"order_id": "ORD-502", "requester_role": "", "checks": [], "summary": ""},
        {"order_id": "ORD-503", "requester_role": "", "checks": [], "summary": ""},
    ]
    batch_results = await app.abatch(
        batch_inputs,
        config={"configurable": {"requester_role": "admin"}},
    )
    for item in batch_results:
        print("abatch summary:", item["summary"])


if __name__ == "__main__":
    asyncio.run(main())
