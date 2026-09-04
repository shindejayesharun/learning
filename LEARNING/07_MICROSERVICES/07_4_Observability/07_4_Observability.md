# 07_4_Observability - Master Book Index & Roadmap

---

## Part I: Distributed Tracing & Telemetry (Tracing)

### 1. Distributed Tracing Architecture
- Why Monolithic Profiling Fails in Microservices Architecture
- Core Tracing Concepts: Trace ID, Span ID, Parent Span, Trace Context Propagation (W3C Trace Context Standard)
- OpenTelemetry (OTel) Specification & Architecture (OTel API, SDK, Collector, Exporters)
- Distributed Tracing Vendors & Visualization Tools: Jaeger, Zipkin, Tempo, Datadog, Dynatrace
- Instrumenting Python Microservices (FastAPI/Django) with OpenTelemetry Auto-Instrumentation

---

## Part II: Centralized Logging & Metrics (Logging & Metrics)

### 2. Centralized Structured Logging
- The Three Pillars of Observability: Logs, Metrics, Tracing
- Moving from Unstructured File Logs to Centralized JSON Logging
- Including Correlation IDs (`trace_id`, `span_id`, `service_name`, `environment`) in Log Context
- Log Aggregation Pipelines: FluentBit, Logstash, Vector, Promtail
- Log Storage & Search: Elasticsearch / OpenSearch, Grafana Loki

### 3. Metrics Collection & Analytics
- Metrics Types: Counters, Gauges, Histograms, Summaries
- Four Golden Signals of Monitoring: Latency, Traffic, Errors, Saturation
- Prometheus Architecture: Pull-Based Metrics Collection, Target Discovery, PromQL
- Instrumenting Microservices with Prometheus Metrics (`prometheus_client`, `prometheus-fastapi-instrumentator`)
- Grafana Dashboards for Microservices Infrastructure & Application Metrics

---

## Part III: Alerting & Service Level Objectives (Alerting)

### 4. Alerting & Incident Management
- Designing Actionable Alerts vs Alert Fatigue
- Alertmanager Integration with Prometheus & PagerDuty / Opsgenie / Slack
- Service Level Definitions
  - Service Level Indicators (SLIs) - Measurable metrics
  - Service Level Objectives (SLOs) - Target reliability goals
  - Service Level Agreements (SLAs) - Business contracts & penalties
- Managing Error Budgets & Burn Rate Alerts
