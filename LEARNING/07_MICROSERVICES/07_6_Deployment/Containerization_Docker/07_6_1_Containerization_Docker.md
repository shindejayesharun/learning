# Microservices: Containerization with Docker

Multi-stage Docker builds, `.dockerignore` optimization, non-root security hardening, and Docker Compose microservices orchestration.

---

## 1. Production Multi-Stage Dockerfile for Python Microservice

```dockerfile
# Stage 1: Build & dependency resolution
FROM python:3.11-slim AS builder

WORKDIR /app
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

RUN pip install --no-cache-dir uv

COPY pyproject.toml uv.lock ./
RUN uv pip install --system --no-cache-dir -r pyproject.toml

# Stage 2: Final minimal runtime image
FROM python:3.11-slim AS runner

WORKDIR /app

# Non-root user security hardening
RUN groupadd -g 10001 appgroup && useradd -u 10001 -g appgroup -s /bin/false appuser

COPY --from=builder /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=builder /usr/local/bin /usr/local/bin
COPY . /app

USER appuser

EXPOSE 8000

CMD ["gunicorn", "-k", "uvicorn.workers.UvicornWorker", "-b", "0.0.0.0:8000", "app.main:app"]
```

---

## 2. Docker Compose Microservices Setup (`docker-compose.yml`)

```yaml
version: '3.8'

services:
  user-service:
    build:
      context: ./services/user-service
    ports:
      - "8001:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/user_db
    depends_on:
      - db

  order-service:
    build:
      context: ./services/order-service
    ports:
      - "8002:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/order_db
    depends_on:
      - db

  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```
