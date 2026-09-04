# 04_1_FastAPI - Master Book Index & Roadmap

---

## Part I: Framework Foundations & Modern Python Ecosystem

### 1. Introduction to FastAPI & Modern Web Architecture
- FastAPI Overview & Core Design Philosophy
- The Python Web Ecosystem (WSGI vs ASGI)
- Core Building Blocks: Starlette (Web/ASGI) + Pydantic (Data Validation) + Type Hints
- Performance Benchmarks & Comparison with Django, Flask, Express, and Go
- Synchronous vs Asynchronous Web Framework Architecture

### 2. Environment Setup & Project Engineering
- Python Environment & Package Managers (`uv`, `poetry`, `pipenv`, `venv`)
- ASGI Server Selection & Configuration
  - Uvicorn (Standard UVLoop & H11 / httptools backend)
  - Granian (Rust-based high-performance HTTP server)
  - Hypercorn (HTTP/2 & HTTP/3 support)
- Development Environment & Live Reload (`--reload`, watchfiles)
- Project Structure Patterns
  - Single-file Architecture (Micro-services / Small APIs)
  - Domain-Driven Design (DDD) & Multi-module Layered Architecture
  - Modular Package Layout (`app/api`, `app/core`, `app/models`, `app/schemas`, `app/services`)
- Environment Variable Management (`pydantic-settings`, `.env` isolation)

### 3. First Application & Interactive Documentation
- Minimal FastAPI Application Blueprint
- Automated OpenAPI (Swagger UI) Specification Generation (`/docs`)
- ReDoc Interactive Documentation (`/redoc`)
- Scalar & Alternative OpenAPI UI Rendering
- Customizing OpenAPI Metadata (Title, Description, Version, Terms of Service, Contact, License)
- OpenAPI Schema Customization (`app.openapi()`, custom tags metadata, operation IDs)

---

## Part II: Routing, Request Handling & Input Validation

### 4. Path Parameters & Path Validation
- Path Parameter Definition & Type Hinting
- Automatic Type Casting & Parsing (int, float, str, UUID, Enum, datetime, Path)
- Path Parameter Validation with `Path()`
  - Numeric Constraints (`gt`, `ge`, `lt`, `le`, `multiple_of`)
  - String Constraints (`min_length`, `max_length`, `pattern` regex)
- Dynamic Path Ordering & Collisions
- File Paths in Path Parameters (`path:path` converter)

### 5. Query Parameters & String Validation
- Query Parameter Declaration & Default Values
- Optional Query Parameters (`Optional[T]` / `T | None`)
- Type Casting for Query Parameters (booleans, numbers, lists, enums)
- Query Validation with `Query()`
  - Parameter Aliases (`alias`, `validation_alias`)
  - Deprecating Query Parameters (`deprecated=True`)
  - Including/Excluding from OpenAPI documentation (`include_in_schema=False`)
  - Multi-value List Query Parameters (`Query(default=[])`)

### 6. Data Modeling & Validation with Pydantic v2
- Pydantic v2 Engine & Performance Improvements (pydantic-core in Rust)
- Declaring Models with `BaseModel`
- Field Customization with `Field()`
  - Title, Description, Examples, Default Factory
  - Strict Mode Validation (`strict=True`)
- Complex Data Types (UUID, EmailStr, HttpUrl, IPvAnyAddress, SecretStr, Json)
- Nested Pydantic Models & Deep Schema Validation
- Pydantic Model Configuration (`ConfigDict`, `extra="forbid"`, `populate_by_name`, `from_attributes`)
- Custom Model Validators (`@field_validator`, `@model_validator`, mode `'before'` / `'after'`)
- Computed Fields (`@computed_field`) & Dynamic Schema Generation
- Root Models (`RootModel`) & Custom Collection Wrappers
- Model Serializers (`@field_serializer`, `@model_serializer`, `.model_dump()`, `.model_dump_json()`)

### 7. Request Body, Form Data & File Uploads
- Request Body Parsing (JSON Payload Handling)
- Combining Path, Query, and Body Parameters
- Singular Body Values with `Body(embed=True)`
- Form Data Handling (`OAuth2PasswordRequestForm`, `Form()`, `python-multipart` backend)
- Single File Uploads (`UploadFile` vs `bytes`, memory consumption trade-offs)
- Multiple File Uploads (`List[UploadFile]`)
- File Size Validation, MIME Type Verification, and Security Sanitization

### 8. Header, Cookie & Response Controls
- Request Headers Extraction (`Header()`, automatic camelCase-to-kebab-case conversion)
- Cookie Parameter Extraction (`Cookie()`)
- Response Status Codes (`status.HTTP_201_CREATED`, `status.HTTP_204_NO_CONTENT`)
- Response Model Customization (`response_model`, `response_model_exclude_unset`, `response_model_exclude_defaults`, `response_model_exclude_none`)
- Direct Response Object Manipulation (`Response`, `JSONResponse`, `ORJSONResponse`, `HTMLResponse`, `FileResponse`)
- Custom Response Headers & Cookies (`response.set_cookie()`, `response.headers`)

---

## Part III: Dependency Injection & Modular Architecture

### 9. FastAPI Dependency Injection Engine
- Conceptual Foundations of Dependency Injection (DI)
- Creating Basic Dependencies (`Depends()`)
- Dependency Functions vs Callable Classes (`__call__`)
- Code Reuse & Request Pre-processing via Dependencies
- Shared State & Request Scope in Dependencies

### 10. Dependency Trees & Advanced DI Patterns
- Sub-dependencies & Multi-level Dependency Trees
- Class-Based Dependencies & Instance Caching (`use_cache=True` vs `use_cache=False`)
- Global Router & Path Operation Dependencies (`dependencies=[Depends(...)]`)
- Security Dependencies (`Security()`, `SecurityScopes`)
- Dynamic Dependency Overriding for Testing & Mocking (`app.dependency_overrides`)

### 11. Context Managers & Cleanup Dependencies
- Dependencies with `yield` (Resource Setup & Cleanup Pattern)
- Execution Flow: Pre-request Execution -> Route Execution -> Post-request Cleanup
- Database Connection / Session Management with `yield` Dependencies
- Context Manager Error Handling in Yield Dependencies (`try...finally`, exception propagation)
- Combining `@asynccontextmanager` with FastAPI Dependencies

### 12. Modular Application Structure with APIRouter
- Organizing Large Applications with `APIRouter`
- Router Prefixing, Tagging, and Responses
- Router-level Dependencies & Security Scopes
- Sub-routers & Hierarchical API Routing (`router.include_router()`)
- Versioned API Routing Strategies (`/api/v1`, `/api/v2`)

---

## Part IV: Database Integration & Async ORM Architecture

### 13. Relational Databases & Async ORMs
- Async Database Driver Architecture (`asyncpg`, `aiosqlite`, `psycopg3`)
- Connection Pooling Strategies & Connection Lifecycle
- SQLAlchemy 2.0 Async Integration
  - Async Engine (`create_async_engine`) & Async Session Factory (`async_sessionmaker`)
  - Declarative Base Models (`Mapped`, `mapped_column`, `relationship`)
  - Async Query Execution (`select`, `join`, `options(selectinload)`, `options(joinedload)`)
  - Repository & Unit of Work (UoW) Architectural Patterns
- SQLModel Integration (Pydantic + SQLAlchemy unification by Tiangolo)
- Tortoise ORM & Peewee-Async Alternatives

### 14. Database Migrations with Alembic
- Alembic Environment Setup for Async Engine (`env.py` async configuration)
- Generating Automated Revisions (`alembic revision --autogenerate`)
- Applying & Rolling Back Migrations (`alembic upgrade head`, `alembic downgrade -1`)
- Custom Migration Operations & Seed Data Insertion
- Managing Database Schema Changes in Production CI/CD Pipelines

### 15. NoSQL, Caching & Vector Databases
- MongoDB Integration with `Motor` (Async Driver) & `Beanie` ODM (Pydantic-based ODM)
- Redis Async Integration (`redis-py` async)
  - Session Storage & Caching Layer
  - Redis Data Structures (Hashes, Sets, Sorted Sets, Streams)
- Vector Databases & AI Integration
  - `pgvector` with SQLAlchemy Async
  - Integration with Qdrant, ChromaDB, and Pinecone for FastAPI AI backends

---

## Part V: Security, Authentication & Authorization

### 16. Authentication Fundamentals & OAuth2
- Security Concepts: Authentication vs Authorization
- OAuth2 Protocol & Grant Types Overview
- OAuth2 Password Flow with Bearer JWT Tokens
- Password Hashing & Salting (`pwdlib`, `passlib`, Argon2id, bcrypt)
- JSON Web Token (JWT) Lifecycle
  - Token Structure (Header, Payload, Signature)
  - Access Tokens vs Refresh Tokens
  - Symmetric (`HS256`) vs Asymmetric (`RS256` / `ES256`) Signing Key Algorithms
  - Token Generation, Decoding, Claims Verification (`exp`, `sub`, `iss`, `aud`), and Revocation

### 17. Role-Based Access Control (RBAC) & Fine-Grained Permissions
- User Roles & Claims-based Authorization
- Scope-Based Authorization using `SecurityScopes`
- Creating Reusable Permission Guards (`RoleChecker`, `PermissionRequired`)
- Multi-Tenant Authorization Strategies
- API Key Authentication (`APIKeyHeader`, `APIKeyQuery`, `APIKeyCookie`)
- Social Authentication / OIDC Integration (Google, GitHub, Auth0)

### 18. Web Security & Threat Mitigation
- Cross-Origin Resource Sharing (CORS) Configuration (`CORSMiddleware`)
- Cross-Site Request Forgery (CSRF) Protection for Session Cookie APIs
- Rate Limiting & Throttling Strategies (`slowapi`, Redis Token Bucket Algorithm)
- Security Response Headers (`Content-Security-Policy`, `X-Frame-Options`, `HSTS`)
- SQL Injection & XSS (Cross-Site Scripting) Prevention Techniques
- Sanitizing Input & Restricting Payload Sizes

---

## Part VI: Asynchronous Architecture & Real-Time APIs

### 19. Async IO & Concurrency Deep Dive
- Python Event Loop Mechanics (`asyncio`, `uvloop`)
- `async def` vs Standard `def` Routes in FastAPI
  - When to use `async def` (I/O-bound operations with async drivers)
  - How standard `def` routes run inside Uvicorn's External Threadpool (`anyio.to_thread.run_sync`)
- CPU-bound Operations: Offloading to ThreadPoolExecutor / ProcessPoolExecutor
- Preventing Event Loop Blocking & Blocking Call Auditing

### 20. Background Tasks & Task Queues
- Native FastAPI `BackgroundTasks` (Post-response execution)
- Limitations of In-Memory Background Tasks
- Distributed Task Queues Integration
  - Celery with Redis / RabbitMQ Broker
  - ARQ (Async Redis Queue for Python asyncio)
  - Taskiq (Modern async distributed task manager)
- Job Monitoring, Retries, and Task Progress Tracking

### 21. WebSockets & Real-Time Communication
- WebSocket Protocol vs HTTP Request-Response Model
- Creating WebSocket Endpoints in FastAPI (`WebSocket`, `websocket.accept()`, `websocket.receive_text()`, `websocket.send_json()`)
- WebSocket Authentication & Connection Lifecycle Management
- Building a Connection Manager (Rooms, Channels, Broadcasts)
- Scaling WebSockets Across Multiple Workers/Nodes using Redis Pub/Sub

### 22. Server-Sent Events (SSE) & Streaming Responses
- Streaming Large Data & Files with `StreamingResponse`
- Server-Sent Events (SSE) Protocol and Use Cases
- Event Streaming for AI / LLM Responses (OpenAI / LangChain streaming integration)
- Byte Range Requests & Video/Audio Streaming

---

## Part VII: Middleware, Error Handling & Advanced Customization

### 23. Middleware Architecture
- FastAPI & Starlette Middleware Pipeline
- Custom Middleware with `BaseHTTPMiddleware`
- Pure ASGI Middleware Implementation (High-performance custom middleware)
- Built-in Middleware (`CORSMiddleware`, `GZipMiddleware`, `TrustedHostMiddleware`, `HTTPSRedirectMiddleware`)
- Request Logging Middleware (Request ID tracking, execution time measurement)

### 24. Exception Handling & Error Standardisation
- Raising Standard Exceptions (`HTTPException`)
- Custom Exception Classes & Global Exception Handlers (`@app.exception_handler`)
- Overriding Validation Exception Handlers (`RequestValidationError`)
- RFC 7807 (Problem Details for HTTP APIs) Standard Compliance
- Unhandled Exception Catching & Graceful Degradation

### 25. Custom Responses & Serialization Options
- High-Performance JSON Serializers (`ORJSONResponse`, `UJSONResponse`)
- Custom Response Types (`HTMLResponse`, `PlainTextResponse`, `FileResponse`, `StreamingResponse`)
- XML / Custom Content Type Serialization
- Customizing Pydantic Schema Serialization for Special Data Types (Decimals, Datetimes, Enums)

### 26. Lifespan Events & Application State
- Modern Application Lifespan Events (`asynccontextmanager` on FastAPI app)
- Replacing Deprecated `@app.on_event("startup")` and `@app.on_event("shutdown")`
- Initializing Shared Resources (DB Pools, Redis Clients, ML Models) on Startup
- Graceful Shutdown & Resource Cleanup
- Managing Application State (`app.state`)

---

## Part VIII: Testing, Optimization & Quality Assurance

### 27. Automated Testing Strategies
- Test Environment Setup with `pytest` & `pytest-asyncio`
- Synchronous Testing with `TestClient` (Starlette / HTTPX wrapper)
- Asynchronous Testing with `HTTPX` (`AsyncClient`)
- Test Fixtures (`conftest.py`, Database session fixtures, Test database setup/teardown)
- Dependency Overrides in Tests (`app.dependency_overrides`)
- Mocking External APIs & Services (`pytest-mock`, `respx`)
- Code Coverage Reporting (`pytest-cov`)

### 28. Performance Tuning & Caching
- Profiling FastAPI Applications (Py-Spy, Yappi, cProfile)
- Response Caching Strategies with Redis (`fastapi-cache2`)
- HTTP Cache Control Headers & ETag Validation
- Database Query Optimization & N+1 Query Elimination
- Benchmark Testing & Load Testing (Locust, k6, wrk)

---

## Part IX: Production Deployment, Monitoring & Microservices

### 29. Containerization & Production Build
- Writing Production Dockerfiles for FastAPI
  - Multi-stage Docker Builds
  - Non-root User Security Hardening
  - Dependency Caching Optimization
- Docker Compose Configurations (FastAPI + PostgreSQL + Redis + Celery + Nginx)

### 30. Deployment Topologies & Reverse Proxies
- Process Managers: Running Gunicorn with Uvicorn Worker Class (`uvicorn.workers.UvicornWorker`)
- Reverse Proxy Configuration (Nginx, Traefik, Caddy)
  - SSL/TLS Termination (Let's Encrypt / Certbot)
  - HTTP/2 & WebSocket Proxying
  - Load Balancing Across Workers
- Cloud Deployment Strategies (AWS ECS, Kubernetes, GCP Cloud Run, Render, DigitalOcean App Platform)

### 31. Observability, Logging & Monitoring
- Structured JSON Logging with `structlog` or `loguru`
- Distributed Tracing with OpenTelemetry & Jaeger / Tempo
- Metrics Collection with Prometheus (`prometheus-fastapi-instrumentator`) & Grafana Dashboards
- Error Tracking & Crash Reporting with Sentry
- Health Check Endpoints (`/healthz`, `/livez`, `/readyz`)

### 32. Microservices, gRPC & Advanced Patterns
- Building FastAPI Microservices Architectural Patterns
- Event-Driven Architecture with FastAPI & Kafka / RabbitMQ
- gRPC + FastAPI Hybrid Applications (High-performance internal RPC + External REST)
- Feature Flags Management in FastAPI Services
- API Gateway Integration (Kong, Tyk, AWS API Gateway)
