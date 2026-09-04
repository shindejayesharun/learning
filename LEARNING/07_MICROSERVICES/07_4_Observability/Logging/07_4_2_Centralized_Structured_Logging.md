# Microservices: Centralized Structured JSON Logging

Structured JSON logging, correlation IDs (`trace_id`), log pipelines (FluentBit / Vector), and Loki / Elasticsearch aggregation.

---

## 1. Structured JSON Log Payload Format

Never output unstructured plain text logs (`print("User logged in")`). Always log structured JSON payload with correlation metadata:

```json
{
  "timestamp": "2026-09-04T10:15:30.123Z",
  "level": "INFO",
  "service_name": "order-service",
  "environment": "production",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "user_id": 1001,
  "action": "ORDER_CREATED",
  "message": "Order #5001 successfully placed.",
  "duration_ms": 45.2
}
```

---

## 2. Python Structured Logging with `structlog`

```python
import structlog
import logging

structlog.configure(
    processors=[
        structlog.contextvars.merge_contextvars,
        structlog.processors.add_log_level,
        structlog.processors.TimeStamper(fmt="iso"),
        structlog.processors.JSONRenderer()
    ],
    logger_factory=structlog.PrintLoggerFactory(),
)

logger = structlog.get_logger()

# Log with Key-Value Metadata
logger.info("order_processed", order_id=5001, amount=250.00, user_id=101)
```
