# Docker Fundamentals, Multi-Stage Builds, Compose & Networking

---

## 1. Containerization Internals: Linux Kernel Isolation

Containers leverage Linux Kernel primitives rather than virtualizing physical hardware:
- **Namespaces**: Isolate resource visibility (`pid` process tree, `net` network interfaces, `mnt` filesystems, `ipc`, `uts`, `user`).
- **Control Groups (cgroups)**: Enforce CPU, memory, and I/O resource limits (`memory.max`, `cpu.weight`).
- **OverlayFS**: Stackable union filesystem using Read-Only base layers topped with a single Read-Write container layer.

```
+-----------------------------------------------------------------------------------+
| Container User Space Process                                                      |
+-----------------------------------------------------------------------------------+
| Linux Kernel (Shared Host OS Kernel)                                              |
|  - Namespaces (Process ID, Network, Mount Isolation)                              |
|  - Cgroups (CPU & Memory Quotas)                                                  |
|  - OverlayFS (Layered Storage Engine)                                             |
+-----------------------------------------------------------------------------------+
| Physical Hardware Infrastructure (x86_64 / ARM64)                                |
+-----------------------------------------------------------------------------------+
```

---

## 2. Production-Grade Multi-Stage Dockerfile for Python FastAPI

This Dockerfile produces a ultra-lightweight, non-root, production image without build tools.

```dockerfile
# -------------------------------------------------------------------
# Stage 1: Build & Dependency Resolution Stage
# -------------------------------------------------------------------
FROM python:3.11-slim AS builder

WORKDIR /app

# Prevent Python from writing bytecode and buffer stdout
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# -------------------------------------------------------------------
# Stage 2: Final Lightweight Security Hardened Runtime Stage
# -------------------------------------------------------------------
FROM python:3.11-slim AS final

WORKDIR /app

# Security: Run as non-root user
RUN groupadd -g 10001 appgroup && \
    useradd -u 10001 -g appgroup -s /bin/sh appuser

# Copy installed dependencies from builder stage
COPY --from=builder /install /usr/local
COPY . /app

RUN chown -R appuser:appgroup /app

USER appuser

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/healthz')" || exit 1

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
```

---

## 3. Production `docker-compose.yml` for Microservices Architecture

```yaml
version: '3.8'

services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: payment-api-service
    restart: always
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://pguser:pgpassword@db:5432/payment_db
      - REDIS_URL=redis://cache:6379/0
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    networks:
      - app-network

  db:
    image: postgres:15-alpine
    container_name: postgres-db
    restart: always
    environment:
      POSTGRES_USER: pguser
      POSTGRES_PASSWORD: pgpassword
      POSTGRES_DB: payment_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U pguser -d payment_db"]
      interval: 5s
      timeout: 5s
      retries: 5
    networks:
      - app-network

  cache:
    image: redis:7-alpine
    container_name: redis-cache
    restart: always
    ports:
      - "6379:6379"
    networks:
      - app-network

volumes:
  postgres_data:
    driver: local

networks:
  app-network:
    driver: bridge
```
