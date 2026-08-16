I'll build you a complete, production-grade reference project for **FastAPI + Prometheus + Grafana on Kubernetes** with **GitHub Actions CI/CD**. Let me create all the manifests, code, and documentation.
Here's your **complete production-grade reference project** for **FastAPI + Prometheus + Grafana on Kubernetes** with **GitHub Actions CI/CD**.

---

## 📦 Download the Full Project

**[Download Project ZIP](sandbox:///mnt/agents/output/fastapi-prometheus-k8s-cicd.zip)**

---

## 🏗️ Architecture at a Glance

```
┌─────────────────────────────────────────────────────────────┐
│                    Kubernetes Cluster                        │
│  ┌─────────┐    ┌─────────────┐    ┌─────────────────┐    │
│  │ Ingress │───▶│ FastAPI     │◀───│ Prometheus      │    │
│  │ (NGINX) │    │ Pods (3-20) │    │ Operator        │    │
│  └─────────┘    └──────┬──────┘    └─────────────────┘    │
│                        /metrics         │                    │
│                         │               │                    │
│                         └───────────────┘                    │
│                                     │                        │
│                              ┌──────▼──────┐                │
│                              │   Grafana   │                │
│                              │  Dashboard  │                │
│                              └─────────────┘                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔑 What's Inside (Industry Standards)

### 1. **FastAPI Application** (`app/`)
- **Prometheus instrumentation** via `starlette-exporter` + custom `prometheus-client` metrics
- **RED metrics**: Rate, Errors, Duration (the golden signals)
- **Business metrics**: `business_orders_created_total`, `db_query_duration_seconds`
- **Health probes**: `/health` (liveness), `/ready` (readiness), `/startup` (startup)
- **Structured logging** with correlation IDs
- **OpenTelemetry** hooks ready for distributed tracing

### 2. **Dockerfile** (Security-First)
- **Multi-stage build** → smaller attack surface
- **Non-root user** (`appuser`, UID 999)
- **Read-only root filesystem** + `emptyDir` for `/tmp`
- **Distroless-inspired** slim image
- **HEALTHCHECK** built-in

### 3. **Kubernetes Manifests** (`k8s/`)
| Manifest | Purpose |
|----------|---------|
| `deployment.yaml` | Rolling updates, zero-downtime, security contexts |
| `service.yaml` | ClusterIP for internal communication |
| `hpa.yaml` | Auto-scale 3→20 pods (CPU 70%, Memory 80%) |
| `networkpolicy.yaml` | **Zero-trust** — only ingress from specific namespaces |
| `servicemonitor.yaml` | Tells Prometheus **what** and **how** to scrape |
| `prometheusrule.yaml` | **Alerting rules** (error rate, latency, crash loops) |
| `serviceaccount.yaml` | Least-privilege SA, token disabled if unused |
| Kustomize overlays | `dev/` (1 replica) vs `prod/` (5 replicas) |

### 4. **Monitoring Stack** (`monitoring/`)
- **Grafana dashboard JSON** — import directly, covers RPS, p50/p95/p99, error rates, business KPIs
- **Prometheus Helm values** — retention, storage, alertmanager Slack integration

### 5. **CI/CD Pipeline** (`.github/workflows/cicd.yaml`)
```
Test (Black/Ruff/Pytest) → Security (Trivy) → Build (multi-arch) → Scan (Trivy image) → Deploy
```
- **Dev**: Auto-deploy on `main` branch
- **Prod**: Deploy on Git tag (`v1.0.0`)
- **Image signing** ready (GHCR)
- **Slack notifications** on prod deploy

---

## 🚀 Quick Start (3 Commands)

```bash
# 1. Install Prometheus + Grafana
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm install prometheus prometheus-community/kube-prometheus-stack \
  -f monitoring/prometheus-values.yaml --namespace monitoring --create-namespace

# 2. Deploy the app
kubectl apply -k k8s/base/

# 3. Access
kubectl port-forward svc/prometheus-grafana 3000:80 -n monitoring
# → http://localhost:3000 (admin/admin)
```

---

## 📊 Key Metrics You'll See

| Metric | Why It Matters |
|--------|---------------|
| `http_requests_total` | **Rate** — how much traffic? |
| `http_request_duration_seconds` | **Duration** — how slow? (p50/p95/p99) |
| `http_requests_total{status=~"5.."}` | **Errors** — what's broken? |
| `business_orders_created_total` | **Business value** — tie tech to revenue |
| `db_query_duration_seconds` | **Bottleneck** — is the DB slow? |

---

## 🛡️ Security Best Practices Applied

| Practice | Implementation |
|----------|---------------|
| Non-root containers | `runAsUser: 999`, `runAsNonRoot: true` |
| Read-only filesystem | `readOnlyRootFilesystem: true` |
| Drop all capabilities | `capabilities: drop: [ALL]` |
| Network isolation | `NetworkPolicy` — ingress only from `ingress-nginx` & `monitoring` |
| No secrets in Git | K8s Secrets template (upgrade to External Secrets Operator) |
| Image scanning | Trivy in CI/CD (repo + image) |
| Distroless build | Multi-stage Dockerfile |

---

## ⚡ CI/CD Flow

```
Push to main
    │
    ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Lint &    │────▶│   Security  │────▶│    Build    │
│    Test     │     │    Scan     │     │  & Push     │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                                │
                                         ┌──────▼──────┐
                                         │  Trivy Scan │
                                         └──────┬──────┘
                                                │
                                    ┌───────────┴───────────┐
                                    ▼                       ▼
                              ┌─────────┐             ┌─────────┐
                              │ Dev Env │             │ Prod Env│
                              │ Auto    │             │ Tag     │
                              │ Deploy  │             │ Deploy  │
                              └─────────┘             └─────────┘
```

---

## 🎯 Learning Path I Recommend

### Phase 1: Understand the Basics (Week 1)
1. Deploy this project on a local cluster (kind/k3d)
2. Hit `/metrics` and understand every line
3. Import the Grafana dashboard and play with it
4. Trigger alerts manually (`curl /error`)

### Phase 2: Customize (Week 2)
1. Add your own business metric to `main.py`
2. Create a new panel in Grafana for it
3. Write a new `PrometheusRule` alert
4. Configure Alertmanager → Slack

### Phase 3: Production Harden (Week 3)
1. Switch to **External Secrets Operator** (AWS Secrets Manager / Vault)
2. Add **PodDisruptionBudget** for zero-downtime node drains
3. Implement **GitOps** with ArgoCD/Flux
4. Add **OpenTelemetry** tracing (Jaeger/Tempo)
5. Set **SLOs** (e.g., 99.9% availability, p95 < 200ms)

---

## 🔥 Pro Tips

| Tip | Why |
|-----|-----|
| Use `histogram_quantile(0.99, ...)` not averages | Averages hide outliers; p99 shows real user experience |
| Keep `scrape_interval: 15s` | Balances granularity vs. storage cost |
| Set `stabilizationWindowSeconds: 300` on HPA scale-down | Prevents thrashing during traffic spikes |
| Use `honorLabels: true` in ServiceMonitor | Preserves your app's labels over Prometheus defaults |
| Tag metrics with `pod`, `namespace` | Essential for debugging in multi-tenant clusters |

---

## 📁 Project Files Breakdown

```
fastapi-prometheus-k8s-cicd/
├── app/
│   ├── main.py              ← Instrumented FastAPI (custom + auto metrics)
│   ├── Dockerfile           ← Multi-stage, non-root, distroless-style
│   └── requirements.txt     ← FastAPI + Prometheus + OpenTelemetry
├── k8s/base/
│   ├── deployment.yaml      ← Production-grade: probes, security, affinity
│   ├── hpa.yaml             ← CPU + memory autoscaling with cooldowns
│   ├── networkpolicy.yaml   ← Zero-trust network isolation
│   ├── servicemonitor.yaml  ← Prometheus scraping discovery
│   └── prometheusrule.yaml  ← Alert definitions
├── monitoring/
│   ├── grafana-dashboard.json   ← Pre-built 9-panel dashboard
│   └── prometheus-values.yaml   ← Helm values for kube-prometheus-stack
└── .github/workflows/
    └── cicd.yaml            ← Full pipeline: test → scan → build → deploy
```

---

## ❓ Common Questions

**Q: Do I need Prometheus Operator?**  
A: Yes, `ServiceMonitor` and `PrometheusRule` are CRDs provided by the Operator. Install via `kube-prometheus-stack` Helm chart.

**Q: Can I use this without Kustomize?**  
A: Yes, just `kubectl apply -f k8s/base/` on each file. Kustomize is recommended for environment management.

**Q: How do I add tracing?**  
A: Uncomment the OpenTelemetry lines in `main.py` and deploy a collector (Jaeger/Tempo/OTel Collector).

**Q: What about logs?**  
A: Add Loki (Grafana's log aggregation) or Fluentd/Fluent Bit → Elasticsearch. The app outputs structured JSON logs ready for parsing.

---

**[Download the complete project here](sandbox:///mnt/agents/output/fastapi-prometheus-k8s-cicd.zip)** and start deploying! 🚀