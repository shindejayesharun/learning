"""
FastAPI Dummy Service with Prometheus Metrics
Industry-standard instrumentation using prometheus-client + starlette-exporter
"""
import os
import time
import random
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.responses import JSONResponse
from prometheus_client import Counter, Histogram, Gauge, Info, generate_latest, CONTENT_TYPE_LATEST
from starlette_exporter import PrometheusMiddleware, handle_metrics

# Configure structured logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("fastapi-app")

# ------------------------------------------------------------------
# Custom Prometheus Metrics (Business + Infrastructure)
# ------------------------------------------------------------------
APP_INFO = Info("fastapi_app", "Application metadata")
REQUEST_COUNT = Counter(
    "http_requests_total",
    "Total HTTP requests",
    ["method", "endpoint", "status_code"]
)
REQUEST_LATENCY = Histogram(
    "http_request_duration_seconds",
    "HTTP request latency",
    ["method", "endpoint"],
    buckets=[0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1.0, 2.5, 5.0, 10.0]
)
ACTIVE_CONNECTIONS = Gauge(
    "active_connections",
    "Number of active connections"
)
BUSINESS_ORDERS_CREATED = Counter(
    "business_orders_created_total",
    "Total orders created",
    ["product_category"]
)
DB_QUERY_LATENCY = Histogram(
    "db_query_duration_seconds",
    "Database query latency",
    ["operation"],
    buckets=[0.001, 0.005, 0.01, 0.025, 0.05, 0.1, 0.5]
)

APP_INFO.info({"version": "1.0.0", "app": "fastapi-dummy"})


# ------------------------------------------------------------------
# Middleware for custom metrics + request logging
# ------------------------------------------------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 Application starting up...")
    yield
    logger.info("🛑 Application shutting down...")


app = FastAPI(
    title="FastAPI Dummy Service",
    description="Production-ready FastAPI with Prometheus metrics",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# Add Prometheus middleware (starlette-exporter handles /metrics)
app.add_middleware(PrometheusMiddleware)
app.add_route("/metrics", handle_metrics)


@app.middleware("http")
async def metrics_middleware(request: Request, call_next):
    """Custom middleware for latency histogram + request counter."""
    start = time.time()
    ACTIVE_CONNECTIONS.inc()

    try:
        response: Response = await call_next(request)
        status = response.status_code
    except Exception as exc:
        status = 500
        raise exc
    finally:
        duration = time.time() - start
        path = request.url.path
        method = request.method

        # Skip metrics endpoint itself to avoid feedback loops
        if path != "/metrics":
            REQUEST_LATENCY.labels(method=method, endpoint=path).observe(duration)
            REQUEST_COUNT.labels(method=method, endpoint=path, status_code=status).inc()

        ACTIVE_CONNECTIONS.dec()
        logger.info(f"{method} {path} {status} | {duration:.4f}s")

    return response


# ------------------------------------------------------------------
# Health & Readiness Probes (Kubernetes Best Practice)
# ------------------------------------------------------------------
@app.get("/health", tags=["Health"])
async def health_check():
    """Liveness probe — returns 200 if app is running."""
    return {"status": "healthy", "service": "fastapi-dummy"}


@app.get("/ready", tags=["Health"])
async def readiness_check():
    """Readiness probe — returns 200 if app can accept traffic."""
    # In real app: check DB, cache, external APIs
    return {"status": "ready", "service": "fastapi-dummy"}


# ------------------------------------------------------------------
# Business Endpoints (with simulated latency)
# ------------------------------------------------------------------
@app.get("/", tags=["Root"])
async def root():
    return {
        "message": "FastAPI Dummy Service",
        "version": "1.0.0",
        "endpoints": [
            "/health", "/ready", "/users", "/orders", "/metrics", "/docs"
        ]
    }


@app.get("/users/{user_id}", tags=["Users"])
async def get_user(user_id: int):
    """Simulate user fetch with DB latency."""
    with DB_QUERY_LATENCY.labels(operation="select_user").time():
        time.sleep(random.uniform(0.001, 0.05))  # Simulate DB hit

    if user_id < 0:
        raise HTTPException(status_code=400, detail="Invalid user ID")

    return {"user_id": user_id, "name": f"User_{user_id}", "email": f"user{user_id}@example.com"}


@app.post("/orders", tags=["Orders"])
async def create_order(request: Request):
    """Simulate order creation with business metrics."""
    body = await request.json()
    category = body.get("category", "unknown")

    with DB_QUERY_LATENCY.labels(operation="insert_order").time():
        time.sleep(random.uniform(0.005, 0.1))

    BUSINESS_ORDERS_CREATED.labels(product_category=category).inc()

    return {
        "order_id": random.randint(1000, 9999),
        "category": category,
        "status": "created"
    }


@app.get("/orders/{order_id}", tags=["Orders"])
async def get_order(order_id: int):
    """Simulate order retrieval."""
    with DB_QUERY_LATENCY.labels(operation="select_order").time():
        time.sleep(random.uniform(0.001, 0.03))

    return {"order_id": order_id, "status": "shipped", "items": 3}


@app.get("/slow", tags=["Debug"])
async def slow_endpoint():
    """Intentionally slow endpoint to test latency histograms."""
    delay = random.uniform(0.5, 2.0)
    time.sleep(delay)
    return {"message": f"Delayed by {delay:.2f}s"}


@app.get("/error", tags=["Debug"])
async def error_endpoint():
    """Intentional error to test error rate alerts."""
    raise HTTPException(status_code=500, detail="Simulated internal error")
