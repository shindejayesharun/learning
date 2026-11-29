"""Phase 0.1 — TypedDict, Annotated metadata, Pydantic v2, and immutability.

Problem statement:
    Validate incoming support requests at the system boundary with Pydantic v2,
    represent internal workflow state with TypedDict + Annotated reducer metadata,
    and contrast safe partial-dict updates against risky in-place mutation.

Expected behavior:
    Valid requests serialize cleanly to JSON, invalid requests raise ValidationError,
    Annotated metadata is introspectable at runtime, and functional state updates
    leave prior state snapshots untouched.
"""

from __future__ import annotations

import copy
import operator
from typing import Annotated, Any, Callable, Literal, TypedDict, get_type_hints

from pydantic import BaseModel, Field, ValidationError, field_validator


# ---------------------------------------------------------------------------
# 1. System-boundary validation with Pydantic v2
# ---------------------------------------------------------------------------
class SupportRequest(BaseModel):
    """Strict boundary schema for external caller input."""

    request_id: str = Field(..., min_length=3, pattern=r"^REQ-\d+$")
    customer_tier: Literal["free", "pro", "enterprise"]
    issue_summary: str = Field(..., min_length=5, max_length=200)
    requested_refund_usd: float = Field(default=0.0, ge=0.0, le=5000.0)

    @field_validator("issue_summary")
    @classmethod
    def strip_and_reject_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 5:
            raise ValueError("issue_summary must contain at least 5 non-space characters")
        return cleaned


# ---------------------------------------------------------------------------
# 2. Internal graph state with TypedDict + Annotated reducer metadata
# ---------------------------------------------------------------------------
class BaseTicketState(TypedDict):
    """Required keys present from the start of a run."""

    request_id: str
    customer_tier: Literal["free", "pro", "enterprise"]
    # Annotated attaches metadata (here: operator.add as a reducer) without
    # changing the runtime type hint used by static checkers.
    audit_log: Annotated[list[str], operator.add]


class OptionalTicketFields(TypedDict, total=False):
    """Optional keys populated as the workflow progresses."""

    route: Literal["billing", "technical"]
    draft_reply: str
    approved: bool


class TicketWorkflowState(BaseTicketState, OptionalTicketFields):
    """Combined state schema using TypedDict inheritance."""


def inspect_reducers(schema: type[Any]) -> dict[str, Callable[..., Any] | None]:
    """Read Annotated metadata from a TypedDict schema (same idea LangGraph uses)."""
    hints = get_type_hints(schema, include_extras=True)
    reducers: dict[str, Callable[..., Any] | None] = {}
    for field_name, hint in hints.items():
        metadata = getattr(hint, "__metadata__", ())
        reducers[field_name] = metadata[0] if metadata else None
    return reducers


def apply_state_update(
    current_state: TicketWorkflowState,
    update: dict[str, Any],
    reducers: dict[str, Callable[..., Any] | None],
) -> TicketWorkflowState:
    """Apply a partial node update to produce a new state snapshot (no mutation)."""
    next_state = copy.deepcopy(current_state)
    for key, new_value in update.items():
        reducer = reducers.get(key)
        if reducer is not None and key in next_state:
            next_state[key] = reducer(next_state[key], new_value)  # type: ignore[literal-required]
        else:
            next_state[key] = new_value  # type: ignore[literal-required]
    return next_state


# ---------------------------------------------------------------------------
# 3. Functional immutability vs. in-place mutation demo
# ---------------------------------------------------------------------------
def bad_mutating_node(state: TicketWorkflowState) -> TicketWorkflowState:
    """Anti-pattern: mutating a list in place corrupts earlier snapshots."""
    state["audit_log"].append("mutated_in_place")
    return state


def good_functional_node(state: TicketWorkflowState) -> dict[str, Any]:
    """Recommended pattern: return only the delta; let reducers merge safely."""
    return {
        "route": "billing",
        "audit_log": [f"routed tier={state['customer_tier']}"],
    }


def main() -> None:
    print("=== 1. Pydantic v2 Boundary Validation & Serialization ===")
    valid_req = SupportRequest(
        request_id="REQ-101",
        customer_tier="pro",
        issue_summary="  Charged twice on monthly invoice  ",
        requested_refund_usd=29.0,
    )
    print("Validated model:", valid_req)
    print("JSON payload:   ", valid_req.model_dump_json())

    try:
        SupportRequest(
            request_id="BAD",
            customer_tier="pro",
            issue_summary="     ",
            requested_refund_usd=-10,
        )
    except ValidationError as exc:
        print(f"Rejected malformed input with {exc.error_count()} validation error(s).")

    print("\n=== 2. TypedDict + Annotated Reducer Inspection ===")
    reducers = inspect_reducers(TicketWorkflowState)
    print("Discovered field reducers:", reducers)

    initial_state: TicketWorkflowState = {
        "request_id": valid_req.request_id,
        "customer_tier": valid_req.customer_tier,
        "audit_log": ["ticket_received"],
    }

    delta = good_functional_node(initial_state)
    next_state = apply_state_update(initial_state, delta, reducers)
    print("Initial state (preserved):", initial_state)
    print("Next state (after delta): ", next_state)

    print("\n=== 3. Why In-Place Mutation Breaks Snapshots ===")
    snapshot_before = initial_state
    # Suppose someone kept a reference to snapshot_before for time-travel/debugging:
    bad_mutating_node(snapshot_before)
    print("Corrupted snapshot_before:", snapshot_before)


if __name__ == "__main__":
    main()
