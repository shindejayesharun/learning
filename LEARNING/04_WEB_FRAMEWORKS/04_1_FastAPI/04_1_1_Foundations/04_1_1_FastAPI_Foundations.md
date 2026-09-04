# FastAPI: Foundations & Project Engineering

A comprehensive deep-dive into FastAPI architecture, ASGI servers, project structure patterns, and interactive OpenAPI documentation.

---

## 1. FastAPI Architecture & Core Building Blocks

FastAPI is a modern, high-performance web framework for building APIs with Python 3.8+ based on standard Python type hints.

```
                     ┌─────────────────────────────────────────┐
                     │               FastAPI                   │
                     │  (Routing, DI, OpenAPI Specs, Docs UI)  │
                     └────────────────────┬────────────────────┘
                                          │
                 ┌────────────────────────┴────────────────────────┐
                 ▼                                                 ▼
   ┌───────────────────────────┐                     ┌───────────────────────────┐
   │         Starlette         │                     │        Pydantic v2        │
   │  (ASGI Routing, Requests, │                     │  (Data Validation, Type   │
   │ WebSockets, Middleware, g)│                     │ Casting, Rust-Core Engine)│
   └───────────────────────────┘                     └───────────────────────────┘
```

### WSGI vs ASGI
- **WSGI (Web Server Gateway Interface - PEP 3333)**: Synchronous single-request-per-thread model. Traditional servers like Gunicorn with sync workers.
- **ASGI (Asynchronous Server Gateway Interface)**: Async event-loop model. Supports WebSockets, HTTP/2, Server-Sent Events, and non-blocking I/O.

---

## 2. Environment Setup & ASGI Server Selection

### Package Managers (`uv` / `poetry`)
```bash
# Using uv (High speed Rust-based package manager)
uv init my_fastapi_app
cd my_fastapi_app
uv add fastapi "uvicorn[standard]" pydantic-settings
```

### ASGI Servers Comparison
1. **Uvicorn**: Standard uvloop + httptools ASGI server.
2. **Granian**: Rust-based high-performance HTTP server for Python/ASGI.
3. **Hypercorn**: Supports HTTP/2 & HTTP/3 (QUIC).

### Launching Uvicorn in Production
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4 --loop uvloop --http httptools
```

---

## 3. Production Project Structure (Domain-Driven Layout)

```
my_fastapi_app/
├── app/
│   ├── __init__.py
│   ├── main.py                   # App instantiation & lifespan
│   ├── core/
│   │   ├── config.py             # Pydantic Settings
│   │   ├── security.py           # Password hashing & JWT
│   │   └── database.py           # Async SQLAlchemy session
│   ├── api/
│   │   ├── v1/
│   │   │   ├── api.py            # APIRouter aggregation
│   │   │   └── endpoints/
│   │   │       ├── users.py
│   │   │       └── auth.py
│   ├── models/                   # SQLAlchemy ORM models
│   ├── schemas/                  # Pydantic v2 schemas
│   └── services/                 # Business logic
├── .env
├── pyproject.toml
└── Dockerfile
```

---

## 4. First Application & Configuration Management

### Configuration (`app/core/config.py`)
```python
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "FastAPI Enterprise"
    API_V1_STR: str = "/api/v1"
    DATABASE_URL: str
    SECRET_KEY: str
    DEBUG: bool = False

    model_config = SettingsConfigDict(env_file=".env", case_sensitive=True)

settings = Settings()
```

### Main Application (`app/main.py`)
```python
from fastapi import FastAPI
from app.core.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc",
)

@app.get("/healthz", tags=["System"])
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}
```

---

## 5. Interactive Documentation & OpenAPI Customization

FastAPI automatically generates an OpenAPI 3.1.0 schema:
- **Swagger UI**: Access at `/docs` (Interactive API testing console).
- **ReDoc**: Access at `/redoc` (Clean publication-grade API reference).
- **Scalar**: Modern alternative rendering using CDN scripts.

### Customizing OpenAPI Schema
```python
from fastapi.openapi.utils import get_openapi

def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema
    openapi_schema = get_openapi(
        title="Custom Corporate API",
        version="2.5.0",
        description="Enterprise grade async API",
        routes=app.routes,
    )
    openapi_schema["info"]["x-logo"] = {"url": "https://fastapi.tiangolo.com/img/logo-margin/logo-teal.png"}
    app.openapi_schema = openapi_schema
    return app.openapi_schema

app.openapi = custom_openapi
```
