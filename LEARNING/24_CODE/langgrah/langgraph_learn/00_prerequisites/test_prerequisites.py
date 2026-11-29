"""Unit tests for Phase 0 prerequisites (typing, async, and FSM mental models)."""

from __future__ import annotations

import asyncio
import importlib.util
import sys
from pathlib import Path

import pytest
from pydantic import ValidationError

HERE = Path(__file__).parent


def _load_module(filename: str, module_name: str):
    spec = importlib.util.spec_from_file_location(module_name, HERE / filename)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    spec.loader.exec_module(module)
    return module


typing_mod = _load_module("01_typing_and_pydantic.py", "p0_typing")
async_mod = _load_module("02_async_and_cancellation.py", "p0_async")
fsm_mod = _load_module("03_orchestration_mental_models.py", "p0_fsm")


def test_support_request_valid_and_invalid() -> None:
    req = typing_mod.SupportRequest(
        request_id="REQ-42",
        customer_tier="enterprise",
        issue_summary="  Need invoice copy  ",
        requested_refund_usd=100.0,
    )
    assert req.issue_summary == "Need invoice copy"

    with pytest.raises(ValidationError):
        typing_mod.SupportRequest(
            request_id="INVALID",
            customer_tier="enterprise",
            issue_summary="   ",
            requested_refund_usd=-1.0,
        )


def test_annotated_reducer_and_immutability() -> None:
    reducers = typing_mod.inspect_reducers(typing_mod.TicketWorkflowState)
    assert reducers["audit_log"] is not None

    initial = {
        "request_id": "REQ-1",
        "customer_tier": "pro",
        "audit_log": ["start"],
    }
    updated = typing_mod.apply_state_update(
        initial,
        typing_mod.good_functional_node(initial),
        reducers,
    )
    assert initial["audit_log"] == ["start"]
    assert updated["audit_log"] == ["start", "routed tier=pro"]
    assert updated["route"] == "billing"


@pytest.mark.asyncio
async def test_async_timeout_and_cancellation() -> None:
    with pytest.raises(TimeoutError):
        await async_mod.fetch_with_timeout("SLOW", delay_sec=0.15, timeout_sec=0.02)

    cleanup_log: list[str] = []
    task = asyncio.create_task(
        async_mod.async_fetch_record("CANCEL-ME", delay_sec=0.5, cleanup_log=cleanup_log)
    )
    await asyncio.sleep(0.01)
    task.cancel()
    with pytest.raises(asyncio.CancelledError):
        await task
    assert cleanup_log == ["cleaned_up:CANCEL-ME"]


def test_cyclic_fsm_self_corrects_and_enforces_policy() -> None:
    # Free tier limit is $25; model suggests True, but deterministic policy denies $50.
    result = fsm_mod.run_cyclic_fsm(
        "Need a refund on my invoice",
        customer_tier="free",
        requested_refund_usd=50.0,
        max_attempts=3,
    )
    assert result["attempts"] == 2
    assert result["validation_errors"] == []
    assert result["model_suggested_approval"] is True
    assert result["policy_approved"] is False
    assert result["status"] == "needs_human"


def test_cyclic_fsm_hits_max_attempts_on_persistent_failure() -> None:
    result = fsm_mod.run_cyclic_fsm(
        "Need a refund",
        customer_tier="pro",
        requested_refund_usd=10.0,
        max_attempts=2,
        force_bad_draft=True,
    )
    assert result["attempts"] == 2
    assert result["status"] == "needs_human"
    assert "missing_reference" in result["validation_errors"]
