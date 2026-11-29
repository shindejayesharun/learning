"""Pytest suite for Phase 1 (01_foundations)."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

import pytest
from langchain_core.messages import AIMessage, HumanMessage
from langgraph.errors import GraphRecursionError
from langgraph.prebuilt import tools_condition
from pydantic import ValidationError

HERE = Path(__file__).parent


def _load_module(filename: str, module_name: str):
    spec = importlib.util.spec_from_file_location(module_name, HERE / filename)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    spec.loader.exec_module(module)
    return module


state_mod = _load_module("01_state_definition.py", "p1_state")
simple_mod = _load_module("02_simple_graph.py", "p1_simple")
route_mod = _load_module("03_conditional_routing.py", "p1_route")


def test_parallel_reducers_and_add_messages() -> None:
    app = state_mod.build_reducer_graph()
    result = app.invoke(
        {
            "status": "new",
            "events": [],
            "metadata": {"source": "pytest"},
            "recent_tags": [],
            "messages": [
                AIMessage(id="msg-1", content="old"),
                HumanMessage(id="msg-2", content="delete-me"),
            ],
        }
    )
    assert result["status"] == "complete"
    assert set(result["events"]) == {
        "start",
        "billing_checked",
        "inventory_checked",
        "finalized",
    }
    assert result["metadata"] == {"source": "pytest", "billing_ok": True, "in_stock": True}
    assert len(result["recent_tags"]) == 3
    assert result["recent_tags"][0] != "t0"
    assert [(m.id, m.content) for m in result["messages"]] == [
        ("msg-1", "Updated assistant greeting.")
    ]


def test_pydantic_state_validation_and_io_separation() -> None:
    pyd_app = state_mod.build_pydantic_graph()
    out = pyd_app.invoke({"ticket_id": "TKT-77"})
    assert out["steps"] == ["validated:TKT-77"]

    with pytest.raises(ValidationError):
        pyd_app.invoke({"ticket_id": "X"})

    io_app = state_mod.build_separated_schema_graph()
    public_out = io_app.invoke({"user_query": "Refund status"})
    assert set(public_out.keys()) == {"answer"}
    assert "internal_secret_score" not in public_out
    assert "internal_notes" not in public_out


@pytest.mark.asyncio
async def test_simple_graph_ainvoke_abatch_and_mermaid() -> None:
    app = simple_mod.build_enrichment_graph()
    mermaid = app.get_graph().draw_mermaid()
    assert "ingest" in mermaid and "summarize" in mermaid

    res = await app.ainvoke(
        {"order_id": "ORD-1", "requester_role": "", "checks": [], "summary": ""},
        config={"configurable": {"requester_role": "ops"}},
    )
    assert res["requester_role"] == "ops"
    assert "fraud_score=low" in res["checks"]
    assert "shipping=in_transit" in res["checks"]

    batch_out = await app.abatch(
        [
            {"order_id": "ORD-2", "requester_role": "", "checks": [], "summary": ""},
            {"order_id": "ORD-3", "requester_role": "", "checks": [], "summary": ""},
        ]
    )
    assert len(batch_out) == 2


def test_conditional_routing_and_recursion_limit() -> None:
    app = route_mod.build_routing_graph()

    ok = app.invoke(
        {
            "ticket_text": "Double charge on invoice",
            "category": "technical",
            "draft": "",
            "attempts": 0,
            "max_attempts": 3,
            "force_infinite_loop": False,
            "history": [],
            "final_status": "",
        }
    )
    assert ok["category"] == "billing"
    assert ok["attempts"] == 2
    assert ok["final_status"] == "ready"

    escalated = app.invoke(
        {
            "ticket_text": "Report a security breach",
            "category": "technical",
            "draft": "",
            "attempts": 0,
            "max_attempts": 3,
            "force_infinite_loop": False,
            "history": [],
            "final_status": "",
        }
    )
    assert escalated["final_status"] == "escalated_to_human"

    with pytest.raises(GraphRecursionError):
        app.invoke(
            {
                "ticket_text": "Unbounded loop test",
                "category": "technical",
                "draft": "",
                "attempts": 0,
                "max_attempts": 3,
                "force_infinite_loop": True,
                "history": [],
                "final_status": "",
            },
            config={"recursion_limit": 5},
        )


def test_tools_condition_routing() -> None:
    with_calls = AIMessage(
        content="",
        tool_calls=[{"name": "ping", "args": {}, "id": "c1"}],
    )
    without_calls = AIMessage(content="done")

    assert tools_condition({"messages": [with_calls]}) == "tools"
    assert tools_condition({"messages": [without_calls]}) == "__end__"

    preview = route_mod.build_tools_condition_preview()
    out_tool = preview.invoke({"messages": [HumanMessage(content="need_tool")]})
    out_direct = preview.invoke({"messages": [HumanMessage(content="hello")]})
    assert out_tool["messages"][-1].content == "Tool executed stub."
    assert out_direct["messages"][-1].content == "Direct answer without tools."
