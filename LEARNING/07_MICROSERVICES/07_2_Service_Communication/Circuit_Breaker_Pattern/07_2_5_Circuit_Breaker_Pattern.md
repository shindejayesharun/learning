# Microservices: Circuit Breaker Pattern

Preventing cascading distributed system failures, circuit breaker states (Closed, Open, Half-Open), failure thresholds, and Python implementation.

---

## 1. Circuit Breaker State Machine

```
                  ┌─────────────────────────────────────────┐
                  │                 CLOSED                  │
                  │ (Normal Operation: Requests Allowed)    │
                  └────────────────────┬────────────────────┘
                                       │ Failure Rate > Threshold
                                       ▼
                  ┌─────────────────────────────────────────┐
                  │                  OPEN                   │
                  │ (Failing: Requests Fail Fast / Fallback)│
                  └────────────────────┬────────────────────┘
                                       │ Sleep Window Expires
                                       ▼
                  ┌─────────────────────────────────────────┐
                  │                HALF-OPEN                │
                  │ (Test Trial Requests Allowed)           │
                  └───────────┬─────────────────┬───────────┘
                              │ Success         │ Failure
                              ▼                 ▼
                           CLOSED              OPEN
```

---

## 2. Python Circuit Breaker (`pybreaker`) Implementation

```python
import pybreaker
import requests

# Create Circuit Breaker: Opens after 5 consecutive failures, resets after 30 sec
db_breaker = pybreaker.CircuitBreaker(fail_max=5, reset_timeout=30)

@db_breaker
def call_external_payment_service(payment_data):
    response = requests.post("https://payment-service.internal/api/pay", json=payment_data, timeout=3.0)
    response.raise_for_status()
    return response.json()

# Safe Wrapper Execution
def process_payment(payment_data):
    try:
        return call_external_payment_service(payment_data)
    except pybreaker.CircuitBreakerError:
        # Fast Fallback when circuit is OPEN
        return {"status": "DEGRADED", "message": "Payment service temporarily unavailable. Queued for later."}
```
