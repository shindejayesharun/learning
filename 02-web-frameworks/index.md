# ⚡ Modern Web Frameworks (FastAPI & Django)

> **Status:** 🔴 Not Started | 🟡 In Progress | 🟢 Mastered  
> **Last Reviewed:** YYYY-MM-DD  
> **Readiness Score:** 0%

---

## 📌 Overview
Mastery of high-performance APIs and scalable web architectures using FastAPI and Django. For a Lead Developer, this means knowing the execution lifecycles, database query optimization, dependency injection design patterns, and handling high concurrent loads.

---

## 🎯 Lead-Level Core Focus Areas
- [ ] **FastAPI Async Paradigm:** Event-loop integration, Pydantic v2 data validation/serialization overhead, Dependency Injection design patterns, and sub-dependency scopes.
- [ ] **Django ORM Optimization:** Eliminating N+1 queries (`select_related`, `prefetch_related`), database routing, transactions, custom querysets/managers, and connection pooling.
- [ ] **Middleware & Security:** Custom middlewares (ASGI/WSGI), authentication flows (OAuth2, JWT, session-based), CORS, rate limiting, and request lifecycle hooks.
- [ ] **Deployment & Scaling Servers:** WSGI (Gunicorn) vs. ASGI (Uvicorn, Hypercorn) architecture, worker processes tuning, handling WebSockets, and Server-Sent Events (SSE).

---

## 🛠️ Subtopic Deep-Dives
*Create subfolders and add links here as you expand your preparation. For example:*
- [ ] [FastAPI Custom Dependencies](./fastapi-dependencies/index.md) — *Re-usable database sessions, authentication scopes, and test mocking.*
- [ ] [Django ORM Performance Tuning](./django-orm-tuning/index.md) — *Analyzing database execution plans, index usage, and custom migration scripts.*

---

## 📝 Key Concepts & Architectural Notes
*Use this space for core snippets or deep-dive summaries.*

### Example: FastAPI Async Dependency with Lifespan
```python
from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql+asyncpg://user:pass@localhost/db"
engine = create_async_engine(DATABASE_URL, pool_size=20, max_overflow=10)
async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize connections, pre-heat caches
    yield
    # Shutdown: Clean up resources, close connections
    await engine.dispose()

app = FastAPI(lifespan=lifespan)

# Dependency Injection for Database Session
async def get_db() -> AsyncSession:
    async with async_session() as session:
        yield session

@app.get("/items")
async def read_items(db: AsyncSession = Depends(get_db)):
    # Handled within the async lifecycle
    pass
```

---

## ❓ Lead-Level Interview Scenarios & Questions
- **Scenario:** A Django application starts experiencing slow response times on search results, hitting the database dozens of times per request.
  - **Diagnosis & Approach:** Use `django-debug-toolbar` or `django-silk` to isolate the queries. Identify missing `select_related` (for ForeignKeys) or `prefetch_related` (for ManyToMany/Reverse relations). Add database indexes for frequently filtered columns.
- **Scenario:** FastAPI endpoint validation with large nested JSON payloads is causing CPU bottlenecks.
  - **Diagnosis & Approach:** Profile the request parsing with `py-spy`. If Pydantic is the bottleneck, leverage Pydantic v2 (written in Rust), simplify validation rules, or run validation tasks in a separate process pool if payloads are extremely large.

---

## 🔗 Resources & References
- 📖 [FastAPI Documentation — Advanced User Guide](https://fastapi.tiangolo.com/advanced/)
- 📖 [Django Documentation — Database access optimization](https://docs.djangoproject.com/en/stable/topics/db/optimization/)
- 💡 [ASGI Specification](https://asgi.readthedocs.io/en/latest/)
