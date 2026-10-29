# Phase 10: Production Deployment, Serving & DevOps

## 🎯 Learning Objectives
- Configure and deploy graphs using `langgraph.json` and the LangGraph CLI.
- Run and debug graphs visually with LangGraph Studio.
- Build a production-ready asynchronous FastAPI service for LangGraph workflows.
- Implement REST endpoints for invocation, SSE streaming, thread inspection, and HITL resumption.
- Containerize LangGraph services with Docker and deploy to Kubernetes with HPA and health probes.

## 📂 Target Structure
- `langgraph.json`: Official LangGraph server configuration.
- `fastapi_app/`:
  - `main.py`: Asynchronous FastAPI gateway with lifespan connection management.
  - `routers/`:
    - `runs.py`: Endpoints for running and streaming executions.
    - `threads.py`: Endpoints for inspecting and modifying thread state.
    - `resumes.py`: Endpoints for resuming interrupted HITL runs.
- `Dockerfile`: Multi-stage, non-root production container.
- `docker-compose.yml`: Local production simulation (FastAPI + Postgres + Redis).
- `k8s_deployment.yaml`: Kubernetes Deployment, Service, and Horizontal Pod Autoscaler manifests.
- `README.md`: This guide.

