# ☁️ Infrastructure, Databases & DevOps

> **Status:** 🔴 Not Started | 🟡 In Progress | 🟢 Mastered  
> **Last Reviewed:** YYYY-MM-DD  
> **Readiness Score:** 0%

---

## 📌 Overview
Provisioning, deployment, monitoring, and scaling of software applications. A Lead Python Developer must design cost-efficient architectures on AWS, optimize multi-stage Docker builds, orchestrate workloads on Kubernetes, fine-tune database configurations, and establish unified observability.

---

## 🎯 Lead-Level Core Focus Areas
- [ ] **Database Optimization & Tuning:** Postgres indexing strategies (B-Tree, GIN, BRIN), partition strategies, query execution analysis (`EXPLAIN ANALYZE`), connection pooling (PgBouncer), and sharding vs. replication.
- [ ] **Docker Containers:** Multi-stage builds for minimal Python images, container security best practices, dependency caching, and environment configuration management.
- [ ] **Kubernetes Orchestration:** Deployments, Services, Ingress controllers, Horizontal Pod Autoscaling (HPA), Resource limits/requests, ConfigMaps, and Secrets.
- [ ] **AWS & Cloud Services:** Core services architecture (ECS, EKS, RDS, S3, IAM, Lambda), serverless architectures, caching (ElastiCache/Redis), and Virtual Private Clouds (VPC) network design.
- [ ] **Observability & CI/CD:** Distributed tracing (OpenTelemetry, Jaeger), log aggregation, Prometheus/Grafana alerting, and secure, zero-downtime CI/CD workflows.

---

## 🛠️ Subtopic Deep-Dives
*Create subfolders and add links here as you expand your preparation. For example:*
- [ ] [Kubernetes Configurations](./k8s-configs/index.md) — *Writing secure manifests, configuring resource limits, and readiness/liveness probes.*
- [ ] [Database Query Optimization](./db-tuning/index.md) — *Analyzing slow queries, optimizing table schemas, and setting up indexing for JSONB fields.*

---

## 📝 Key Concepts & Architectural Notes
*Use this space for core snippets or deep-dive summaries.*

### Example: Production-Grade Python Dockerfile (Multi-stage)
```dockerfile
# Stage 1: Build dependencies
FROM python:3.11-slim AS builder

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# Stage 2: Final minimal runtime image
FROM python:3.11-slim AS runner

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy installed dependencies from builder stage
COPY --from=builder /root/.local /root/.local
COPY . .

ENV PATH=/root/.local/bin:$PATH
ENV PYTHONUNBUFFERED=1

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## ❓ Lead-Level Interview Scenarios & Questions
- **Scenario:** A service deployed in Kubernetes experiences a sudden spike in traffic, pod resources hit limits, and the API throws 503 Service Unavailable errors.
  - **Diagnosis & Approach:** Define a Horizontal Pod Autoscaler (HPA) using CPU/memory utilization thresholds. Ensure proper liveness and readiness probes are configured so traffic is only routed to ready pods. Adjust resource limits/requests to prevent OOMKilled events.
- **Scenario:** A database server CPU is pegged at 100% and queries are timing out during peak hours.
  - **Diagnosis & Approach:** Connect to Postgres and query `pg_stat_activity` to find long-running queries. Run `EXPLAIN (ANALYZE, BUFFERS)` on slow queries to identify missing indexes or sequential scans. Configure connection pooling using PgBouncer to prevent database thread overhead.

---

## 🔗 Resources & References
- 📖 [Kubernetes Docs — Configure Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)
- 📖 [Docker Docs — Best practices for writing Dockerfiles](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- 💡 [PostgreSQL Wiki — Indexing Strategies](https://wiki.postgresql.org/wiki/Indexes)
