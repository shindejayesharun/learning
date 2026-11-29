"""Phase 0.2 & 0.3 — Evolution of LLM Orchestration & LangGraph Ecosystem Check.

Problem statement:
    Implement the same support-ticket workflow as:
      1) a linear chain (A -> B -> C),
      2) a conditional router (A -> [B or C]), and
      3) a cyclic FSM loop (draft <-> validate -> terminal) with a max_attempts budget.
    Keep deterministic policy enforcement separate from fake model suggestions,
    and report installed LangGraph ecosystem versions.

Expected behavior:
    Demonstrates why chains cannot self-correct, how routers specialize branches,
    how cyclic FSMs iterate until passing or hitting max_attempts, and prints the
    installed versions of core LangGraph packages.
"""

from __future__ import annotations

from importlib import metadata
from typing import Literal, TypedDict


class TicketFSMState(TypedDict):
    """Minimal FSM state for comparing orchestration patterns."""

    ticket_text: str
    customer_tier: Literal["free", "pro", "enterprise"]
    requested_refund_usd: float
    category: Literal["billing", "technical"]
    draft: str
    model_suggested_approval: bool
    policy_approved: bool
    validation_errors: list[str]
    attempts: int
    max_attempts: int
    status: Literal["in_progress", "approved", "needs_human"]


# ---------------------------------------------------------------------------
# Deterministic Policy vs. Fake Model Suggestion
# ---------------------------------------------------------------------------
def fake_model_suggest_reply(ticket_text: str, attempt: int, feedback: list[str]) -> tuple[str, bool]:
    """Deterministic stub mimicking a model that improves on later attempts."""
    # Notice the fake model optimistically suggests approving every refund!
    suggested_approval = True
    if attempt == 1 and "missing_reference" not in feedback:
        # First draft intentionally omits the required ticket reference ID.
        return ("We received your request and will review it.", suggested_approval)
    return (
        f"Reference #TKT-42: Regarding '{ticket_text}', we have processed next steps.",
        suggested_approval,
    )


def enforce_refund_policy(customer_tier: str, requested_refund_usd: float) -> bool:
    """Trusted application policy: model text CANNOT override refund authorization."""
    limits = {"free": 25.0, "pro": 100.0, "enterprise": 500.0}
    return requested_refund_usd <= limits.get(customer_tier, 0.0)


def validate_draft(draft: str) -> list[str]:
    """Deterministic validator checking structural requirements."""
    errors: list[str] = []
    if "Reference #TKT-" not in draft:
        errors.append("missing_reference")
    if len(draft) < 25:
        errors.append("draft_too_short")
    return errors


# ---------------------------------------------------------------------------
# Pattern 1: Linear Chain (A -> B -> C)
# ---------------------------------------------------------------------------
def run_linear_chain(ticket_text: str) -> dict[str, str]:
    """Unidirectional pipeline: cannot retry or branch if validation fails."""
    normalized = ticket_text.strip()
    draft, _ = fake_model_suggest_reply(normalized, attempt=1, feedback=[])
    formatted = f"[CHAIN OUTPUT] {draft}"
    return {"draft": draft, "final": formatted}


# ---------------------------------------------------------------------------
# Pattern 2: Conditional Router (A -> [B or C])
# ---------------------------------------------------------------------------
def classify_ticket(ticket_text: str) -> Literal["billing", "technical"]:
    lowered = ticket_text.lower()
    if any(word in lowered for word in ("invoice", "refund", "charge", "billing")):
        return "billing"
    return "technical"


def run_conditional_router(ticket_text: str, customer_tier: str, refund_usd: float) -> dict[str, object]:
    """Single branch decision without looping."""
    route = classify_ticket(ticket_text)
    if route == "billing":
        approved = enforce_refund_policy(customer_tier, refund_usd)
        return {"route": route, "policy_approved": approved, "handler": "billing_queue"}
    return {"route": route, "policy_approved": False, "handler": "tech_queue"}


# ---------------------------------------------------------------------------
# Pattern 3: Cyclic FSM Loop (Draft <-> Validate -> Exit)
# ---------------------------------------------------------------------------
def run_cyclic_fsm(
    ticket_text: str,
    customer_tier: Literal["free", "pro", "enterprise"],
    requested_refund_usd: float,
    max_attempts: int = 3,
    force_bad_draft: bool = False,
) -> TicketFSMState:
    """Finite state machine loop with bounded retries and policy separation."""
    state: TicketFSMState = {
        "ticket_text": ticket_text,
        "customer_tier": customer_tier,
        "requested_refund_usd": requested_refund_usd,
        "category": classify_ticket(ticket_text),
        "draft": "",
        "model_suggested_approval": False,
        "policy_approved": False,
        "validation_errors": [],
        "attempts": 0,
        "max_attempts": max_attempts,
        "status": "in_progress",
    }

    while state["status"] == "in_progress":
        # Node 1: Generate / revise draft
        state["attempts"] += 1
        if force_bad_draft:
            draft, model_approval = ("bad", True)
        else:
            draft, model_approval = fake_model_suggest_reply(
                state["ticket_text"],
                attempt=state["attempts"],
                feedback=state["validation_errors"],
            )
        state["draft"] = draft
        state["model_suggested_approval"] = model_approval

        # Node 2: Validate draft + apply trusted authorization policy
        errors = validate_draft(state["draft"])
        state["validation_errors"] = errors
        state["policy_approved"] = enforce_refund_policy(
            state["customer_tier"], state["requested_refund_usd"]
        )

        # Edge / Transition condition
        if not errors:
            state["status"] = "approved" if state["policy_approved"] else "needs_human"
        elif state["attempts"] >= state["max_attempts"]:
            state["status"] = "needs_human"

    return state


def inspect_installed_ecosystem() -> dict[str, str]:
    """Phase 0.3: Verify installed LangGraph ecosystem package versions."""
    packages = [
        "langgraph",
        "langgraph-checkpoint",
        "langgraph-checkpoint-sqlite",
        "langchain-core",
        "langchain-groq",
        "pydantic",
        "fastapi",
        "pytest",
    ]
    versions: dict[str, str] = {}
    for pkg in packages:
        try:
            versions[pkg] = metadata.version(pkg)
        except metadata.PackageNotFoundError:
            versions[pkg] = "NOT INSTALLED"
    return versions


def main() -> None:
    print("=== 1. Linear Chain ===")
    print(run_linear_chain("Duplicate invoice charge"))

    print("\n=== 2. Conditional Router ===")
    print(run_conditional_router("Duplicate invoice charge", "free", 50.0))

    print("\n=== 3. Cyclic FSM Loop (Self-Correcting on Attempt 2) ===")
    fsm_ok = run_cyclic_fsm("Duplicate invoice charge", "free", requested_refund_usd=50.0)
    print(
        f"attempts={fsm_ok['attempts']}, status={fsm_ok['status']}, "
        f"model_suggested_approval={fsm_ok['model_suggested_approval']}, "
        f"policy_approved={fsm_ok['policy_approved']}"
    )

    print("\n=== 4. Cyclic FSM Loop (Bounded Exit on Repeated Failure) ===")
    fsm_fail = run_cyclic_fsm("Duplicate invoice charge", "pro", 50.0, max_attempts=2, force_bad_draft=True)
    print(
        f"attempts={fsm_fail['attempts']}, status={fsm_fail['status']}, "
        f"errors={fsm_fail['validation_errors']}"
    )

    print("\n=== 5. Phase 0.3 Ecosystem Packages ===")
    for pkg, ver in inspect_installed_ecosystem().items():
        print(f"  {pkg:28s} {ver}")


if __name__ == "__main__":
    main()
