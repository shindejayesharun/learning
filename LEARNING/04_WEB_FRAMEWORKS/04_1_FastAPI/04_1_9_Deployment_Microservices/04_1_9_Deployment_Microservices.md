# FastAPI: Production Deployment, Monitoring & Microservices

Multi-stage Docker containerization, Gunicorn/Uvicorn production execution, Prometheus metrics, and Microservice architectures.

---

## 1. Production Multi-Stage Dockerfile

```dockerfile
# Stage 1: Build dependencies
FROM python:3.11-slim as builder

WORKDIR /app
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

RUN pip install --no-cache-dir uv

COPY pyproject.toml uv.lock ./
RUN uv pip install --system --no-cache-dir -r pyproject.toml

# Stage 2: Runtime image
FROM python:3.11-slim as runner

WORKDIR /app

# Non-root user for security
RUN groupadd -g 999 appuser && useradd -r -u 999 -g appuser appuser

COPY --from=builder /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=builder /usr/local/bin /usr/local/bin
COPY . /app

USER appuser

EXPOSE 8000

CMD ["gunicorn", "-k", "uvicorn.workers.UvicornWorker", "-c", "gunicorn_conf.py", "app.main:app"]
```

---

## 2. Gunicorn Worker Configuration (`gunicorn_conf.py`)

```python
import multiprocessing

bind = "0.0.0.0:8000"
workers = multiprocessing.cpu_count() * 2 + 1
worker_class = "uvicorn.workers.UvicornWorker"
keepalive = 120
timeout = 30
loglevel = "info"
accesslog = "-"
errorlog = "-"
```

---

## 3. Metrics Instrumentator (Prometheus Integration)

```python
from fastapi import FastAPI
from prometheus_fastapi_instrumentator import Instrumentator

app = FastAPI()

# Enable Prometheus metrics tracking on /metrics
Instrumentator().instrument(app).expose(app)

@app.get("/api/v1/orders")
async def get_orders():
    return [{"order_id": 101, "amount": 250.00}]
```

---

## 4. Building Microservices with FastAPI & gRPC

```
                      ┌───────────────────────────┐
                      │    API Gateway (FastAPI)  │
                      └─────────────┬─────────────┘
                                    │ gRPC (Protobuf / HTTP/2)
                      ┌─────────────┴─────────────┐
                      ▼                           ▼
        ┌───────────────────────────┐ ┌───────────────────────────┐
        │   User Microservice       │ │   Order Microservice      │
        │   (FastAPI + AsyncPG)     │ │   (FastAPI + Redis)       │
        └───────────────────────────┘ └───────────────────────────┘
```
