# Microservices: Metrics Collection (Prometheus & Grafana)

The Four Golden Signals of monitoring, Prometheus metric types (Counter, Gauge, Histogram), PromQL queries, and Grafana dashboards.

---

## 1. The Four Golden Signals of Monitoring

1. **Latency**: Time taken to service a request (Distinguish success latency vs error latency).
2. **Traffic**: Demand on system (HTTP requests/sec, network I/O bits/sec).
3. **Errors**: Rate of failed requests (HTTP 5xx responses, unhandled exceptions).
4. **Saturation**: How full the service is (CPU usage %, Memory %, Queue depth).

---

## 2. Prometheus Metric Types in Python

```python
from prometheus_client import Counter, Gauge, Histogram, start_http_server
import time

# 1. COUNTER: Monotonically increasing number (e.g. Total Requests)
REQUEST_COUNT = Counter('http_requests_total', 'Total HTTP requests', ['method', 'endpoint', 'status'])

# 2. GAUGE: Number that goes up and down (e.g. Active Connections)
ACTIVE_CONNECTIONS = Gauge('active_db_connections', 'Current active DB connections')

# 3. HISTOGRAM: Measures duration or size in configurable buckets (e.g. Request Latency)
REQUEST_LATENCY = Histogram('http_request_duration_seconds', 'HTTP request latency', ['endpoint'])

# Usage Example
@REQUEST_LATENCY.labels(endpoint='/orders').time()
def process_order():
    REQUEST_COUNT.labels(method='POST', endpoint='/orders', status='200').inc()
    ACTIVE_CONNECTIONS.inc()
    time.sleep(0.05)
    ACTIVE_CONNECTIONS.dec()
```

---

## 3. PromQL Queries for Dashboards

```promql
# Rate of HTTP 5xx Errors over 5 minutes
sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) * 100

# 95th Percentile Latency across endpoints
histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))
```
