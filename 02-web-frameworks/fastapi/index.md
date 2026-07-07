I'll research the latest FastAPI trends, ecosystem updates, and best practices for 2026 to build you a comprehensive roadmap
Here is your **comprehensive, modernized FastAPI Learning Roadmap for 2026**, built with the same granular depth as your Python and Django roadmaps. It incorporates the latest FastAPI 0.128+ features, Pydantic v2 (now mandatory), modern tooling (`uv`, `ruff`), async-first database patterns, and production-ready practices.

---

# ⚡ The Ultimate FastAPI Roadmap 2026
*From First Endpoint to Production-Grade Async APIs*

---

## Tier 0: Modern Environment Setup
*Goal: Master the 2026 FastAPI toolchain before writing your first endpoint.*

### 0.1 The Modern Python + FastAPI Toolchain
*   **0.1.1 `uv` for FastAPI Projects**
    *   `uv init --python 3.14` — pin modern Python with free-threading support.
    *   `uv add fastapi uvicorn[standard] pydantic` — install core dependencies.
    *   `uv add --dev pytest httpx ruff mypy` — dev dependencies.
    *   `uv run fastapi dev main.py` — run with auto-reload (FastAPI CLI).
    *   `uv.lock` for deterministic dependency locking.
*   **0.1.2 FastAPI CLI (Built-in)**
    *   `fastapi dev main.py` — development server with auto-reload.
    *   `fastapi run main.py` — production server (wraps Uvicorn).
    *   Replaces manual `uvicorn` invocation for simple cases.
*   **0.1.3 Project Structure Standards**
    *   `src/` layout vs flat layout.
    *   `pyproject.toml` as single source of truth.
    *   Modern structure: `app/routers/`, `app/models/`, `app/schemas/`, `app/services/`, `app/core/`, `app/deps/`.

### 0.2 FastAPI Version Strategy (2026)
*   **0.2.1 FastAPI 0.128+ (Current)**
    *   **Pydantic v2 only** — v1 support completely dropped in 0.128.0 
    *   Python 3.14 support added in 0.118.3 
    *   Starlette upgraded to `>=0.40.0,<1.0.0` 
*   **0.2.2 Migration from Pydantic v1**
    *   Use `bump-pydantic` CLI tool for automated migration 
    *   Key renames: `Config` → `ConfigDict`, `orm_mode` → `from_attributes`, `schema_extra` → `json_schema_extra`, `@validator` → `@field_validator`, `.dict()` → `.model_dump()`, `.json()` → `.model_dump_json()` 
    *   `regex` parameter in `Query`/`Path` → `pattern` 
*   **0.2.3 OpenAPI 3.1 by Default**
    *   FastAPI generates OpenAPI 3.1.0 specifications automatically 
    *   Webhooks support in OpenAPI 3.1 
    *   Use `openapi-downgrade` for legacy tools (e.g., Azure APIM) that only support 3.0 

---

## Tier 1: FastAPI Foundations
*Goal: Understand FastAPI's core architecture and build your first API.*

### 1.1 Application Instance
*   **1.1.1 Creating the App:** `app = FastAPI(title="...", version="...", description="...")`.
*   **1.1.2 Lifespan Events:** `asynccontextmanager` for startup/shutdown (replaces deprecated `@app.on_event`).
    ```python
    from contextlib import asynccontextmanager
    @asynccontextmanager
    async def lifespan(app: FastAPI):
        # startup
        yield
        # shutdown
    app = FastAPI(lifespan=lifespan)
    ```
*   **1.1.3 Middleware Stack:** `CORSMiddleware`, `TrustedHostMiddleware`, `GZipMiddleware`, custom middleware.

### 1.2 Path Operations (Endpoints)
*   **1.2.1 HTTP Methods:** `@app.get()`, `@app.post()`, `@app.put()`, `@app.patch()`, `@app.delete()`.
*   **1.2.2 Path Parameters:** `{item_id}`, type conversion, `Path()` validation.
*   **1.2.3 Query Parameters:** Optional/required, `Query()` validation, `alias`, `deprecated`, `include_in_schema`.
*   **1.2.4 Request Body:** `Body()`, `Body(embed=True)`, multiple body parameters.
*   **1.2.5 Response Models:** `response_model`, `response_model_exclude`, `response_model_by_alias`.
*   **1.2.6 Status Codes:** `status_code` parameter, `fastapi.status` constants.

### 1.3 Automatic Documentation
*   **1.3.1 Swagger UI:** `/docs` — interactive API documentation.
*   **1.3.2 ReDoc:** `/redoc` — alternative documentation UI.
*   **1.3.3 OpenAPI JSON:** `/openapi.json` — raw specification.
*   **1.3.4 Customization:** `openapi_tags`, `summary`, `description`, `operation_id`, `deprecated`.

---

## Tier 2: Pydantic v2 Deep Dive
*Goal: Master data validation, serialization, and settings management with Pydantic v2.*

### 2.1 Pydantic v2 Models
*   **2.1.1 `BaseModel`:** Defining schemas with type hints.
*   **2.1.2 Field Validation:** `Field(default, ..., alias, ge, le, min_length, max_length, pattern)`.
*   **2.1.3 ConfigDict:** `model_config = ConfigDict(from_attributes=True, strict=True, str_strip_whitespace=True)`.
    *   `from_attributes=True` (replaces `orm_mode=True`) for ORM compatibility 
*   **2.1.4 Serialization:** `.model_dump()`, `.model_dump_json()`, `.model_validate()`, `.model_validate_json()`.
    *   **5–50x faster than Pydantic v1** due to Rust-based `pydantic-core` 

### 2.2 Advanced Validation
*   **2.2.1 Custom Validators:** `@field_validator` (replaces `@validator`) 
    ```python
    from pydantic import field_validator
    @field_validator('email')
    @classmethod
    def validate_email(cls, v: str) -> str:
        if '@' not in v:
            raise ValueError('Invalid email')
        return v.lower()
    ```
*   **2.2.2 Model Validators:** `@model_validator(mode='before'/'after')` for cross-field validation.
*   **2.2.3 Computed Fields:** `@computed_field` for derived properties.
*   **2.2.4 Strict Mode:** `strict=True` — disable automatic type coercion for safer APIs 

### 2.3 Settings Management
*   **2.3.1 `pydantic-settings`:** `BaseSettings` with automatic env var loading.
    ```python
    from pydantic_settings import BaseSettings
    class Settings(BaseSettings):
        database_url: str
        secret_key: str
        debug: bool = False
    ```
*   **2.3.2 Environment Files:** `.env` file support, `env_file` parameter.
*   **2.3.3 Secrets:** `SecretsSettingsSource` for Docker secrets / Kubernetes secrets.

### 2.4 Specialized Types
*   **2.4.1 `EmailStr`:** Email validation (requires `email-validator`).
*   **2.4.2 `HttpUrl`:** URL validation.
*   **2.4.3 `UUID1`, `UUID4`, `UUID5`:** UUID validation.
*   **2.4.4 `PastDate`, `FutureDate`:** Date constraints.
*   **2.4.5 `PaymentCardNumber`:** Credit card validation.
*   **2.4.6 `Annotated`:** `Annotated[str, Field(...)]` — modern, explicit field metadata.

---

## Tier 3: Routing & Request Handling
*Goal: Build scalable, modular API architectures.*

### 3.1 APIRouter
*   **3.1.1 Creating Routers:** `router = APIRouter(prefix="/items", tags=["items"])`.
*   **3.1.2 Including Routers:** `app.include_router(router)`.
*   **3.1.3 Router Dependencies:** `dependencies=[Depends(get_current_user)]`.
*   **3.1.4 Nested Routers:** Modular architecture per domain.

### 3.2 Request Handling
*   **3.2.1 Request Object:** `Request` — access headers, cookies, client info.
*   **3.2.2 Headers:** `Header()` validation, custom headers.
*   **3.2.3 Cookies:** `Cookie()` validation.
*   **3.2.4 Files & Forms:** `UploadFile`, `File()`, `Form()`.
    ```python
    @app.post("/upload/")
    async def upload(file: UploadFile = File(...)):
        contents = await file.read()
        return {"filename": file.filename, "size": len(contents)}
    ```
*   **3.2.5 Form Data:** `Form()` for `application/x-www-form-urlencoded`.

### 3.3 Response Handling
*   **3.3.1 JSONResponse:** Default response.
*   **3.3.2 Custom Responses:** `HTMLResponse`, `PlainTextResponse`, `RedirectResponse`, `StreamingResponse`, `FileResponse`.
*   **3.3.3 StreamingResponse:** For large files, SSE (Server-Sent Events).
*   **3.3.4 Response Headers & Cookies:** `response.headers`, `response.set_cookie()`.
*   **3.3.5 Exception Responses:** `HTTPException(status_code, detail, headers)`.

### 3.4 Advanced Routing
*   **3.4.1 Path Converters:** `int`, `float`, `path`, `str`, custom converters.
*   **3.4.2 Mounts:** `app.mount("/static", StaticFiles(...))` for static files.
*   **3.4.3 Exception Handlers:** `@app.exception_handler(CustomException)`.
*   **3.4.4 Custom Response Classes:** Extending `JSONResponse`.

---

## Tier 4: Dependency Injection System
*Goal: Build modular, testable, and reusable code with FastAPI's DI.*

### 4.1 Dependency Basics
*   **4.1.1 `Depends()`:** `async def get_db(): ...` → `db: AsyncSession = Depends(get_db)`.
*   **4.1.2 Sub-dependencies:** Dependencies can depend on other dependencies.
*   **4.1.3 Dependency Scopes:** Request-scoped (default), no built-in singleton/session scope (manage manually).

### 4.2 Advanced Dependencies
*   **4.2.1 `Annotated` + `Depends`:** `Annotated[AsyncSession, Depends(get_db)]` — cleaner syntax.
*   **4.2.2 Classes as Dependencies:** `class CommonQueryParams: ...` → `commons: Annotated[CommonQueryParams, Depends()]`.
*   **4.2.3 Generator Dependencies:** `yield` for cleanup (database session closure).
    ```python
    async def get_db() -> AsyncGenerator[AsyncSession, None]:
        async with async_session() as session:
            yield session
    ```
*   **4.2.4 Router-Level Dependencies:** `APIRouter(dependencies=[...])`.
*   **4.2.5 Global Dependencies:** `FastAPI(dependencies=[...])`.
*   **4.2.6 `Security` Scopes:** OAuth2 scopes with `Security(get_current_user, scopes=["admin"])`.

---

## Tier 5: Database Integration (Async-First)
*Goal: Connect to databases with modern async ORMs and drivers.*

### 5.1 SQLAlchemy 2.0 + Async
*   **5.1.1 Engine Creation:** `create_async_engine("postgresql+asyncpg://...")`.
*   **5.1.2 AsyncSession:** `async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)`.
*   **5.1.3 Mapped Classes (2.0 Style):**
    ```python
    from sqlalchemy.orm import Mapped, mapped_column, DeclarativeBase
    class Base(DeclarativeBase): pass
    class User(Base):
        __tablename__ = "users"
        id: Mapped[int] = mapped_column(primary_key=True)
        email: Mapped[str] = mapped_column(unique=True)
    ```
*   **5.1.4 CRUD Operations:** `session.add()`, `await session.commit()`, `await session.refresh()`, `await session.execute(select(...))`.
*   **5.1.5 Dependency Injection Pattern:**
    ```python
    async def get_db() -> AsyncGenerator[AsyncSession, None]:
        async with async_session() as session:
            yield session
    ```
*   **5.1.6 N+1 Prevention:** `selectinload()`, `joinedload()`, `lazy="selectin"` 

### 5.2 SQLModel (FastAPI Creator's Library)
*   **5.2.1 Unified Models:** SQLAlchemy + Pydantic in one class.
    ```python
    from sqlmodel import SQLModel, Field
    class Hero(SQLModel, table=True):
        id: int | None = Field(default=None, primary_key=True)
        name: str
        secret_name: str
    ```
*   **5.2.2 Async SQLModel:** Uses SQLAlchemy's `AsyncSession`, `create_async_engine` 
*   **5.2.3 When to Use:** Greenfield projects, rapid prototyping, when you want fewer files.
*   **5.2.4 When NOT to Use:** Complex ORM needs, mature projects with separate schema layers 

### 5.3 Database Migrations
*   **5.3.1 Alembic:** `alembic init`, `alembic revision --autogenerate`, `alembic upgrade head`.
*   **5.3.2 Async Alembic:** `asyncpg` driver, `run_sync()` for metadata operations 
*   **5.3.3 Migration Best Practices:** Test migrations on copies, avoid data migrations in schema migrations.

### 5.4 Alternative Databases
*   **5.4.1 MongoDB:** `motor` (async driver), Beanie ODM.
*   **5.4.2 Redis:** `redis-py` with async support, caching layer.
*   **5.4.3 Elasticsearch:** `elasticsearch-py` async client.
*   **5.4.4 NoSQL Patterns:** Document modeling, denormalization, eventual consistency.

---

## Tier 6: Authentication & Security
*Goal: Secure your APIs with industry-standard authentication patterns.*

### 6.1 OAuth2 with Password (Built-in)
*   **6.1.1 `OAuth2PasswordBearer`:** Token URL, `Authorization: Bearer <token>` header.
*   **6.1.2 Password Hashing:** `passlib[bcrypt]` — never store plain passwords.
*   **6.1.3 JWT Tokens:** `python-jose[cryptography]` for encoding/decoding.
    ```python
    from jose import jwt
    def create_access_token(data: dict, expires_delta: timedelta | None = None):
        to_encode = data.copy()
        expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
        to_encode.update({"exp": expire})
        return jwt.encode(to_encode, SECRET_KEY, algorithm="HS256")
    ```
*   **6.1.4 Token Validation:** `OAuth2PasswordBearer` dependency, `HTTPException` for invalid tokens.

### 6.2 Advanced Security Patterns
*   **6.2.1 Refresh Tokens:** Short-lived access tokens + long-lived refresh tokens.
*   **6.2.2 Role-Based Access Control (RBAC):** Scopes/permissions in JWT payload, `Security` dependency.
*   **6.2.3 API Keys:** `APIKeyHeader`, `APIKeyQuery`, `APIKeyCookie`.
*   **6.2.4 OAuth2/OIDC Integration:** `authlib`, `httpx-oauth`, external providers (Google, GitHub).
*   **6.2.5 `axioms-fastapi`:** Production-ready OAuth2/OIDC authorization server integration 

### 6.3 Security Best Practices
*   **6.3.1 HTTPS Only:** Never transmit tokens over HTTP.
*   **6.3.2 CORS:** `CORSMiddleware` with restricted origins.
*   **6.3.3 Rate Limiting:** `slowapi` (Redis-backed), `fastapi-limiter`.
*   **6.3.4 Input Sanitization:** Pydantic validation, `bleach` for HTML.
*   **6.3.5 Security Headers:** HSTS, CSP, X-Frame-Options via middleware.
*   **6.3.6 Dependency Scanning:** `safety`, `pip-audit`, Snyk.

---

## Tier 7: Background Tasks & Job Queues
*Goal: Handle async work without blocking API responses.*

### 7.1 FastAPI BackgroundTasks
*   **7.1.1 Simple Background Tasks:** `BackgroundTasks` for fire-and-forget operations.
    ```python
    @app.post("/send-email/")
    async def send_email(email: str, background_tasks: BackgroundTasks):
        background_tasks.add_task(send_email_async, email)
        return {"message": "Email queued"}
    ```
*   **7.1.2 Limitations:** Runs in the same process, lost on server restart, not suitable for heavy/long tasks 

### 7.2 Celery for Distributed Tasks
*   **7.2.1 Setup:** Celery + Redis/RabbitMQ broker.
*   **7.2.2 Task Definition:** `@celery_app.task`, `delay()`, `apply_async()`.
*   **7.2.3 Integration:** Trigger Celery tasks from FastAPI endpoints.
*   **7.2.4 Flower:** Monitoring Celery tasks via web UI.

### 7.3 Alternative Task Queues
*   **7.3.1 `arq`:** Async-first, Redis-based, type-safe alternative to Celery.
*   **7.3.2 `dramatiq`:** Simple, Redis/RabbitMQ, middleware-based.
*   **7.3.3 `huey`:** Lightweight, SQLite/Redis/File backends.
*   **7.3.4 APScheduler:** In-process scheduling for cron-like jobs.

### 7.4 Task Patterns
*   **7.4.1 Idempotency:** Tasks should be safe to retry.
*   **7.4.2 Retries:** Exponential backoff, max retries.
*   **7.4.3 Dead Letter Queues:** Handling failed tasks.
*   **7.4.4 Task Result Storage:** Redis, database, or dedicated result backend.

---

## Tier 8: Real-Time Features (WebSockets & SSE)
*Goal: Build bidirectional and streaming APIs.*

### 8.1 WebSockets
*   **8.1.1 Basic WebSocket:** `WebSocket` class, `accept()`, `receive_text()`, `send_text()`, `close()`.
    ```python
    @app.websocket("/ws")
    async def websocket_endpoint(websocket: WebSocket):
        await websocket.accept()
        try:
            while True:
                data = await websocket.receive_text()
                await websocket.send_text(f"Echo: {data}")
        except WebSocketDisconnect:
            pass
    ```
*   **8.1.2 Connection Manager:** Track active connections, broadcast messages.
*   **8.1.3 Authentication:** Token validation in `connect()` via query param or subprotocol.
*   **8.1.4 Redis Pub/Sub:** For multi-instance WebSocket broadcasting.
*   **8.1.5 When to Use:** Chat apps, collaborative editing, live dashboards, gaming 

### 8.2 Server-Sent Events (SSE)
*   **8.2.1 StreamingResponse:** `media_type="text/event-stream"`.
    ```python
    from fastapi.responses import StreamingResponse
    async def event_stream():
        for i in range(100):
            yield f"data: Progress {i}%\n\n"
            await asyncio.sleep(1)
    @app.get("/events")
    async def events():
        return StreamingResponse(event_stream(), media_type="text/event-stream")
    ```
*   **8.2.2 When to Use:** Progress bars, live metrics, notifications (one-way server → client) 
*   **8.2.3 SSE vs WebSockets:** SSE for one-way streaming, WebSockets for bidirectional 

### 8.3 Push Notifications
*   **8.3.1 Firebase Cloud Messaging (FCM):** `pyfcm` for mobile push.
*   **8.3.2 Web Push:** `pywebpush` for browser notifications.
*   **8.3.3 Integration Pattern:** REST endpoint triggers → background task sends push 

---

## Tier 9: Testing & Quality Assurance
*Goal: Build confidence with comprehensive, fast tests.*

### 9.1 Testing with pytest
*   **9.1.1 `TestClient`:** Synchronous testing for async apps.
    ```python
    from fastapi.testclient import TestClient
    client = TestClient(app)
    def test_read_item():
        response = client.get("/items/1")
        assert response.status_code == 200
    ```
*   **9.1.2 Async Testing:** `pytest-asyncio`, `AsyncClient` from `httpx` for true async tests.
*   **9.1.3 Fixtures:** `app` fixture, `client` fixture, `db` fixture with rollback.
*   **9.1.4 Dependency Overrides:** `app.dependency_overrides[get_db] = override_get_db`.
*   **9.1.5 Database Isolation:** Transactional tests with rollback after each test 

### 9.2 Factory Boy for Test Data
*   **9.2.1 `factory.Factory`:** Generate test Pydantic models.
*   **9.2.2 `factory.SubFactory`:** Nested object creation.
*   **9.2.3 Faker Integration:** `factory.Faker("email")`, `factory.Faker("name")`.

### 9.3 Code Quality Tooling
*   **9.3.1 `ruff`:** All-in-one linter/formatter (replaces flake8, Black, isort).
*   **9.3.2 `mypy` / `pyright`:** Type checking with Pydantic plugin.
*   **9.3.3 `pre-commit`:** Git hooks for `ruff`, `mypy`.
*   **9.3.4 `pytest-cov`:** Coverage reporting, aim for 80%+.

---

## Tier 10: Performance & Optimization
*Goal: Scale your FastAPI application to handle high traffic.*

### 10.1 ASGI Server Optimization
*   **10.1.1 Uvicorn:** Default, `uvloop` + `httptools`, ~20MB per worker.
    *   Production: `gunicorn -k uvicorn.workers.UvicornWorker` or Uvicorn directly with workers 
*   **10.1.2 Granian:** Rust-based, highest throughput, ~15MB per worker.
    *   **~2x higher RPS than Uvicorn in benchmarks**, lower max latency (2.8x vs 6.8x gap) 
    *   Pre-1.0, smaller community, harder debugging across Rust/Python boundary 
*   **10.1.3 Hypercorn:** HTTP/3 (QUIC) support, trio compatibility.
    *   Use when you need HTTP/3 or trio 
*   **10.1.4 Worker Sizing:** Async workers handle thousands of connections — `cores` or `cores + 1` is usually enough 

### 10.2 Database Performance
*   **10.2.1 Connection Pooling:** `asyncpg` pool, SQLAlchemy `pool_size`, `max_overflow`.
*   **10.2.2 Query Optimization:** `selectinload`, `joinedload`, `lazy="selectin"`.
*   **10.2.3 Caching:** Redis for response caching, `functools.lru_cache` for in-memory.
*   **10.2.4 Pagination:** Cursor-based vs offset-based for large datasets.

### 10.3 Async Patterns
*   **10.3.1 `asyncio.gather`:** Parallel async operations.
*   **10.3.2 `asyncio.create_task`:** Fire-and-forget within endpoint.
*   **10.3.3 `aiohttp` / `httpx`:** Async HTTP clients for external API calls.
    *   **Never use `requests` in async endpoints** — blocks the event loop.
*   **10.3.4 `aiocache`:** Async caching with Redis/Memcached.

---

## Tier 11: Deployment & Production
*Goal: Ship your FastAPI application with confidence.*

### 11.1 Containerization
*   **11.1.1 Dockerfile Best Practices:** Multi-stage builds, non-root user, `.dockerignore`.
*   **11.1.2 `uv` in Docker:** `UV_COMPILE_BYTECODE=1`, `UV_LINK_MODE=copy`, cache mounts.
    ```dockerfile
    FROM ghcr.io/astral-sh/uv:python3.14-alpine
    COPY pyproject.toml uv.lock ./
    RUN uv sync --frozen --no-dev
    COPY . .
    CMD ["uv", "run", "fastapi", "run", "main.py"]
    ```
*   **11.1.3 Docker Compose:** App, DB, Redis services.

### 11.2 Production Servers
*   **11.2.1 Uvicorn Direct:** `uvicorn main:app --workers 4 --host 0.0.0.0`.
    *   Uvicorn now supports worker scale-out natively (since Aug 2024) 
*   **11.2.2 Gunicorn + UvicornWorker:** Traditional, mature process management.
*   **11.2.3 Granian:** `granian --interface asgi --workers 4 main:app` — highest performance 
*   **11.2.4 Reverse Proxy:** Nginx (SSL termination, static files), Traefik (cloud-native).

### 11.3 Cloud Deployment
*   **11.3.1 PaaS:** Render, Railway, Fly.io, PythonAnywhere.
*   **11.3.2 IaaS:** AWS ECS, GCP Cloud Run, Azure Container Apps.
*   **11.3.3 Serverless:** AWS Lambda (Mangum adapter), Google Cloud Functions.
*   **11.3.4 Kubernetes:** Helm charts, HPA for auto-scaling.

### 11.4 Monitoring & Observability
*   **11.4.1 Logging:** `structlog` for structured JSON logging.
*   **11.4.2 Metrics:** Prometheus + Grafana, `prometheus-fastapi-instrumentator`.
*   **11.4.3 Tracing:** OpenTelemetry, Jaeger for distributed tracing.
*   **11.4.4 Error Tracking:** Sentry integration.
*   **11.4.5 Health Checks:** `/health` and `/ready` endpoints for K8s probes.

---

## Tier 12: Advanced Patterns & Architecture
*Goal: Build enterprise-grade, maintainable applications.*

### 12.1 Design Patterns
*   **12.1.1 Repository Pattern:** Abstract database access layer.
*   **12.1.2 Service Layer:** Business logic separated from routes.
*   **12.1.3 Unit of Work:** Transaction boundary management.
*   **12.1.4 CQRS:** Separate read/write models for complex domains.
*   **12.1.5 Event-Driven Architecture:** Domain events, message bus.

### 12.2 API Versioning
*   **12.2.1 URL Path:** `/v1/items`, `/v2/items`.
*   **12.2.2 Header:** `Accept: application/vnd.api.v1+json`.
*   **12.2.3 Router Organization:** Separate routers per version.

### 12.3 Error Handling
*   **12.3.1 Custom Exception Classes:** Domain-specific exceptions.
*   **12.3.2 Global Exception Handlers:** `@app.exception_handler()`.
*   **12.3.3 Consistent Error Responses:** `{ "detail": "...", "code": "...", "timestamp": "..." }`.

### 12.4 OpenAPI & SDK Generation
*   **12.4.1 Custom OpenAPI:** `app.openapi()` override.
*   **12.4.2 Webhooks in OpenAPI 3.1:** `@app.webhooks.post()` 
*   **12.4.3 SDK Generation:** `openapi-generator`, Speakeasy, `hey-api` for TypeScript clients 

---

## Tier 13: AI/ML Integration & Specialization
*Goal: Integrate AI capabilities into your FastAPI applications.*

### 13.1 LLM Integration
*   **13.1.1 OpenAI API:** `openai` Python SDK, streaming responses.
*   **13.1.2 Streaming LLM Responses:** `StreamingResponse` with async generators.
    ```python
    async def stream_llm(prompt: str):
        async for chunk in openai.chat.completions.create(
            model="gpt-4", messages=[{"role": "user", "content": prompt}],
            stream=True
        ):
            yield f"data: {chunk.choices[0].delta.content}\n\n"
    ```
*   **13.1.3 Local Models:** Ollama, LM Studio, `transformers` pipeline.

### 13.2 RAG (Retrieval-Augmented Generation)
*   **13.2.1 Vector Databases:** Chroma, Pinecone, Weaviate, Qdrant.
*   **13.2.2 Embeddings:** `sentence-transformers`, OpenAI embeddings.
*   **13.2.3 Document Chunking:** Semantic chunking strategies.
*   **13.2.4 FastAPI as RAG Backend:** Upload documents, query endpoint returns augmented responses.

### 13.3 Agentic Systems
*   **13.3.1 LangChain Integration:** Chains, agents, tools via FastAPI endpoints.
*   **13.3.2 CrewAI:** Multi-agent orchestration.
*   **13.3.3 Tool APIs:** Expose Python functions as LLM-callable tools.

---

## 🚀 Quick-Start: Your First Modern FastAPI Project

```bash
# 1. Install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Create project
mkdir myfastapi && cd myfastapi
uv init --python 3.14
uv add fastapi uvicorn[standard] pydantic pydantic-settings
uv add --dev pytest httpx ruff mypy

# 3. Create main.py
cat > main.py << 'EOF'
from fastapi import FastAPI

app = FastAPI(title="My API", version="1.0.0")

@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/items/{item_id}")
async def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}
EOF

# 4. Run development server
uv run fastapi dev main.py

# 5. View docs at http://localhost:8000/docs

# 6. Run tests
uv run pytest
```

---

## Key Changes from Older FastAPI Tutorials

| Area | Legacy (Pre-2024) | Modern 2026 |
|------|-------------------|-------------|
| **Pydantic** | v1 (`Config`, `orm_mode`, `@validator`) | **v2 only** (`ConfigDict`, `from_attributes`, `@field_validator`)  |
| **Serialization** | `.dict()`, `.json()` | `.model_dump()`, `.model_dump_json()`  |
| **Tooling** | pip, requirements.txt | **`uv`** — unified, fast, lockfile-based |
| **Linting** | flake8, Black, isort | **`Ruff`** — all-in-one, 10–100x faster |
| **ASGI Server** | Uvicorn only | **Uvicorn / Granian** — choose based on needs  |
| **OpenAPI** | 3.0.x | **3.1.0** with webhooks support  |
| **Database** | sync SQLAlchemy 1.x | **Async SQLAlchemy 2.0** with `asyncpg`  |
| **Settings** | `python-decouple`, manual | **`pydantic-settings`** — type-safe, env-aware |
| **Background Tasks** | Celery for everything | **FastAPI `BackgroundTasks`** for light, **Celery/arq** for heavy  |
| **Real-Time** | Often skipped | **First-class WebSockets + SSE** coverage  |
| **AI Integration** | — | **Tier 13: LLM, RAG, Agentic systems** |

This roadmap positions you to build **modern, async-first, production-grade FastAPI applications** using the 2026 ecosystem's best practices. Let me know if you want me to expand any tier into a full tutorial or project-based learning path!