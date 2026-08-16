# FastAPI + Prometheus + Grafana on Kubernetes

> **Production-ready reference architecture** for deploying FastAPI with full observability stack on Kubernetes, including GitHub Actions CI/CD.

---

## 📁 Project Structure

```
.
├── app/                          # FastAPI application
│   ├── main.py                   # Instrumented FastAPI app
│   ├── requirements.txt          # Python dependencies
│   ├── Dockerfile                # Multi-stage, non-root build
│   └── .dockerignore
├── k8s/
│   ├── base/                     # Base Kustomize manifests
│   │   ├── namespace.yaml
│   │   ├── serviceaccount.yaml
│   │   ├── configmap.yaml
│   │   ├── secret.yaml
│   │   ├── deployment.yaml       # Production-grade deployment
│   │   ├── service.yaml
│   │   ├── hpa.yaml              # Horizontal Pod Autoscaler
│   │   ├── networkpolicy.yaml    # Zero-trust networking
│   │   ├── servicemonitor.yaml   # Prometheus scraping config
│   │   ├── prometheusrule.yaml   # Alerting rules
│   │   └── kustomization.yaml
│   └── overlays/
│       ├── dev/                  # Dev environment overrides
│       └── prod/                 # Prod environment overrides
├── monitoring/
│   ├── grafana-dashboard.json    # Pre-built dashboard
│   └── prometheus-values.yaml    # kube-prometheus-stack values
├── .github/workflows/
│   └── cicd.yaml                 # Full CI/CD pipeline
└── README.md                     # This file
```

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Kubernetes Cluster                        │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │  Ingress     │───▶│  FastAPI     │◀───│  Prometheus  │      │
│  │  Controller  │    │  Pods (3-20) │    │  Operator    │      │
│  └──────────────┘    └──────┬───────┘    └──────┬───────┘      │
│                             │                    │              │
│                        /metrics              ServiceMonitor      │
│                             │                    │              │
│                             └────────────────────┘              │
│                                                  │              │
│                                           ┌──────▼──────┐       │
│                                           │   Grafana   │       │
│                                           │  Dashboards │       │
│                                           └─────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

### Key Components

| Component | Purpose | Technology |
|-----------|---------|------------|
| **Metrics Collection** | Scrapes `/metrics` from pods | Prometheus Operator + ServiceMonitor |
| **Visualization** | Dashboards & exploration | Grafana |
| **Alerting** | PagerDuty/Slack notifications | PrometheusRule + Alertmanager |
| **Auto-scaling** | Scale based on CPU/memory | HPA v2 |
| **Security** | Network isolation, non-root containers | NetworkPolicy, SecurityContext |
| **CI/CD** | Build, test, scan, deploy | GitHub Actions |

---

## 🚀 Quick Start

### Prerequisites

- Kubernetes cluster (EKS/GKE/AKS or local with kind/k3d)
- `kubectl`, `helm`, `kustomize` installed
- Docker (for local testing)

### Step 1: Install Prometheus + Grafana Stack

```bash
# Add Helm repo
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

# Install kube-prometheus-stack
helm install prometheus prometheus-community/kube-prometheus-stack \
  -f monitoring/prometheus-values.yaml \
  --namespace monitoring --create-namespace

# Verify
kubectl get pods -n monitoring
kubectl get svc -n monitoring
```

### Step 2: Deploy FastAPI Application

```bash
# Apply base manifests
kubectl apply -k k8s/base/

# Or use overlay
kubectl apply -k k8s/overlays/dev/

# Verify
kubectl get pods -n fastapi-prod
kubectl get svc -n fastapi-prod
```

### Step 3: Access Services

```bash
# Port-forward Grafana
kubectl port-forward svc/prometheus-grafana 3000:80 -n monitoring
# Open http://localhost:3000 (admin/admin)

# Port-forward FastAPI
kubectl port-forward svc/fastapi-service 8080:80 -n fastapi-prod
# Open http://localhost:8080/docs

# Check metrics
kubectl port-forward svc/fastapi-service 8080:80 -n fastapi-prod
curl http://localhost:8080/metrics
```

### Step 4: Import Grafana Dashboard

1. Go to Grafana → Dashboards → Import
2. Upload `monitoring/grafana-dashboard.json`
3. Select Prometheus datasource

---

## 📊 Metrics Explained

### Infrastructure Metrics (Auto-collected)

| Metric | Type | Description |
|--------|------|-------------|
| `http_requests_total` | Counter | Total requests by method/endpoint/status |
| `http_request_duration_seconds` | Histogram | Request latency distribution |
| `active_connections` | Gauge | Current open connections |

### Business Metrics (Custom)

| Metric | Type | Description |
|--------|------|-------------|
| `business_orders_created_total` | Counter | Orders by product category |
| `db_query_duration_seconds` | Histogram | DB query latency by operation |

### Why These Metrics?

- **RED Method**: Rate (RPS), Errors, Duration → `http_requests_total`, `http_request_duration_seconds`
- **USE Method**: Utilization, Saturation, Errors → CPU/memory + `active_connections`
- **Business KPIs**: `business_orders_created_total` ties tech metrics to business value

---

## 🛡️ Security Best Practices Implemented

### 1. Container Security
```yaml
securityContext:
  runAsNonRoot: true
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities:
    drop: [ALL]
```

### 2. Network Isolation
```yaml
# Only ingress from specific namespaces
ingress:
  - from:
      - namespaceSelector:
          matchLabels:
            name: ingress-nginx
```

### 3. Secret Management
- Secrets in K8s (base64) → **Upgrade to**: External Secrets Operator or Sealed Secrets
- No secrets in Git → Use GitHub Secrets for CI/CD

### 4. Image Security
- Multi-stage build (smaller attack surface)
- Trivy scanning in CI/CD
- Non-root user in Dockerfile

---

## ⚡ CI/CD Pipeline Stages

```
Push to main/tag
    │
    ▼
┌─────────────┐
│  1. Test    │  ← Black, Ruff, Pytest
└──────┬──────┘
       ▼
┌─────────────┐
│ 2. Security │  ← Trivy repo scan
└──────┬──────┘
       ▼
┌─────────────┐
│ 3. Build    │  ← Docker buildx, multi-arch
└──────┬──────┘
       ▼
┌─────────────┐
│ 4. Scan     │  ← Trivy image scan
└──────┬──────┘
       ▼
┌─────────────┐     ┌─────────────┐
│ 5. Dev      │ OR  │ 6. Prod     │  ← Kustomize + kubectl
│  Deploy     │     │  Deploy     │
└─────────────┘     └─────────────┘
```

### Deployment Strategy

- **Dev**: Auto-deploy on `main` branch push
- **Prod**: Manual deploy on Git tag (`v1.0.0`)
- **Rollback**: `kubectl rollout undo deployment/fastapi-app`

---

## 📈 Autoscaling Configuration

```yaml
# HPA scales 3 → 20 pods based on:
metrics:
  - cpu: 70% average utilization
  - memory: 80% average utilization

behavior:
  scaleUp: immediate (0s stabilization)
  scaleDown: 5min cooldown (prevents flapping)
```

### When to Scale?

| Scenario | Action |
|----------|--------|
| CPU > 70% | Scale up (+4 pods max per 15s) |
| CPU < 70% for 5min | Scale down (-10% per min) |
| Memory > 80% | Scale up |

---

## 🔔 Alerting Rules

| Alert | Condition | Severity |
|-------|-----------|----------|
| **HighErrorRate** | 5xx rate > 5% for 2min | Critical |
| **HighLatency** | p95 > 500ms for 3min | Warning |
| **PodCrashLooping** | > 0 restarts in 10min | Critical |
| **FastAPIDown** | Metrics endpoint unreachable | Critical |

### Alert Routing

```
Critical → PagerDuty/Opsgenie → Page on-call
Warning  → Slack #alerts       → Notify team
```

---

## 🧪 Local Development

```bash
# 1. Create virtualenv
cd app
python -m venv venv && source venv/bin/activate

# 2. Install deps
pip install -r requirements.txt

# 3. Run locally
uvicorn main:app --reload

# 4. Test endpoints
curl http://localhost:8000/
curl http://localhost:8000/metrics
curl -X POST http://localhost:8000/orders -H "Content-Type: application/json" -d '{"category":"electronics"}'
```

---

## 🔧 Advanced Topics

### 1. Adding Custom Business Metrics

```python
from prometheus_client import Counter

MY_METRIC = Counter("my_feature_usage_total", "Usage", ["plan"])

@app.post("/feature")
async def use_feature(plan: str = "free"):
    MY_METRIC.labels(plan=plan).inc()
    return {"status": "ok"}
```

### 2. Distributed Tracing (OpenTelemetry)

The app includes OpenTelemetry dependencies. To enable:

```python
from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor
FastAPIInstrumentor.instrument_app(app)
```

Deploy Jaeger/Tempo and set `OTEL_EXPORTER_OTLP_ENDPOINT`.

### 3. Service Mesh (Istio/Linkerd)

If using Istio:
- Remove `NetworkPolicy` (Istio manages mTLS)
- Add `sidecar.istio.io/inject: "true"` annotation
- Use Istio metrics instead of custom ones

### 4. Long-term Storage

For production, add Thanos or Cortex:

```yaml
# Thanos sidecar in prometheus-values.yaml
prometheus:
  prometheusSpec:
    thanos:
      objectStorageConfig:
        name: thanos-objstore
        key: objstore.yml
```

---

## 📚 Learning Path

### Beginner
1. Deploy this repo as-is
2. Explore `/metrics` endpoint
3. Import Grafana dashboard
4. Trigger alerts manually (`/error` endpoint)

### Intermediate
1. Add custom business metrics to your app
2. Configure Alertmanager for Slack/PagerDuty
3. Set up HPA and load-test with `k6` or `locust`
4. Implement GitOps with ArgoCD/Flux

### Advanced
1. Add OpenTelemetry tracing
2. Deploy Thanos for long-term metrics
3. Implement SLO-based alerting (burn rate)
4. Add cost optimization (KEDA for event-driven scaling)

---

## 📝 Checklist for Production

- [ ] Change default Grafana password
- [ ] Use External Secrets Operator for secrets
- [ ] Enable PodDisruptionBudget (PDB)
- [ ] Configure backup for Prometheus/Grafana PVCs
- [ ] Set up log aggregation (Loki/Fluentd)
- [ ] Add rate limiting at ingress
- [ ] Enable mTLS (Istio/Linkerd)
- [ ] Define SLOs and error budgets
- [ ] Run chaos engineering (Litmus/PowerfulSeal)
- [ ] Document runbooks for each alert

---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing`)
5. Open Pull Request

---

## 📄 License

MIT License — use freely for learning and production.

---

> **Need help?** Open an issue or reach out. Happy monitoring! 🚀
