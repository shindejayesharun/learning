# Phase 9: Observability, Evaluation & Testing

## 🎯 Learning Objectives
- Instrument LangGraph applications with LangSmith tracing, metadata tagging, and latency metrics.
- Export telemetry to OpenTelemetry (OTel), Datadog, or Grafana.
- Unit test individual graph nodes as pure functions in complete isolation.
- Mock LLM responses and external tool calls deterministically using `pytest` fixtures.
- Test state transitions, edge routing, and HITL interrupts without calling live LLMs.
- Build LLM-as-a-judge evaluation pipelines for tool accuracy, goal completion, and trajectory checks.

## 📂 Target Structure
- `01_langsmith_tracing_setup.py`: Tracing, tagging, and latency attribution.
- `02_opentelemetry_integration.py`: OpenTelemetry exporter setup for enterprise APM.
- `test_nodes_unit.py`: Pytest unit tests for isolated node functions.
- `test_graph_flow_mocked.py`: Pytest tests for routing and state transitions with mocked LLMs.
- `test_hitl_interrupts.py`: Deterministic testing of breakpoints and state resumptions.
- `eval_agent_trajectories.py`: Automated LLM-as-a-judge benchmarks for agent accuracy.
- `README.md`: This guide.

