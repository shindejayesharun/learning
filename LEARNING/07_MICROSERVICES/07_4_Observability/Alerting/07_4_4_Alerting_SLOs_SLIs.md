# Microservices: Alerting, SLIs, SLOs & Error Budgets

Service Level Indicators (SLIs), Service Level Objectives (SLOs), Service Level Agreements (SLAs), Error Budget burn rates, and Prometheus Alertmanager rules.

---

## 1. SLI, SLO & SLA Definitions

```
                     SLI (Service Level Indicator)
             "What is the actual measured metric?"
          (e.g., 99.85% of HTTP requests return < 200ms)
                               │
                               ▼
                     SLO (Service Level Objective)
             "What target does the engineering team set?"
          (e.g., Maintain 99.9% availability per 30 days)
                               │
                               ▼
                     SLA (Service Level Agreement)
             "What business contract/penalty exists?"
          (e.g., If uptime < 99.5%, refund customer 10%)
```

---

## 2. Error Budget & Burn Rate

- **Error Budget**: The allowable unreliability ($100\% - \text{SLO}$). For a 99.9% monthly uptime SLO, the Error Budget is $0.1\%$ (~43 minutes of downtime per month).
- **Burn Rate**: The rate at which a service consumes its Error Budget. A burn rate of 1 consumes the entire budget over the target period.

---

## 3. Prometheus Alerting Rule Manifest

```yaml
groups:
  - name: microservices_alerts
    rules:
      - alert: HighErrorRate
        expr: (sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))) > 0.05
        for: 2m
        labels:
          severity: critical
        annotations:
          summary: "Service {{ $labels.service }} error rate exceeded 5%"
          description: "Current error rate is {{ $value | printf \"%.2f\" }}%"
```
