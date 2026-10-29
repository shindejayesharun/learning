# Phase 4: Human-in-the-Loop (HITL) Workflows

## 🎯 Learning Objectives
- Implement static breakpoints (`interrupt_before`, `interrupt_after`) for safety-critical actions.
- Use dynamic inline interrupts with `interrupt()` and resume them using `Command(resume=...)`.
- Implement review patterns: Binary Approval, Parameter Editing (modifying tool arguments), and Reviewer Feedback loops.
- Design multi-turn interactive conversational agents that ask clarifying questions without losing execution state.

## 📂 Target Structure
- `01_static_breakpoints.py`: Pausing before tool execution with `interrupt_before=['tools']`.
- `02_dynamic_inline_interrupts.py`: Modern `interrupt()` syntax for mid-node pauses.
- `03_review_approve_reject_pattern.py`: Gating sensitive actions (payments, emails, deletions).
- `04_edit_state_before_resumption.py`: Reviewer mutating tool arguments before allowing execution.
- `05_conversational_disambiguation.py`: Clarification loops when user intent or parameters are ambiguous.
- `README.md`: This guide.

