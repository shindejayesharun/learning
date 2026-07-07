Here is your **comprehensive, modernized Flask Learning Roadmap for 2026**, built with the same granular depth as your Python, Django, and FastAPI roadmaps. It incorporates Flask 3.1.x features, the Flask/Quart async ecosystem, modern tooling (`uv`, `ruff`), and production-ready practices.

---

# 🌶️ The Ultimate Flask Roadmap 2026
*From First Route to Production-Grade Microservices*

---

## Tier 0: Modern Environment Setup
*Goal: Master the 2026 Flask toolchain before writing your first route.*

### 0.1 The Modern Python + Flask Toolchain
*   **0.1.1 `uv` for Flask Projects**
    *   `uv init --python 3.14` — pin modern Python.
    *   `uv add flask gunicorn` — install core dependencies.
    *   `uv add --dev pytest ruff mypy` — dev dependencies.
    *   `uv run flask --app app run` — run development server.
    *   `uv.lock` for deterministic dependency locking.
*   **0.1.2 Project Structure Standards**
    *   `src/` layout vs flat layout.
    *   `pyproject.toml` as single source of truth.
    *   Modern structure: `app/`, `app/routes/`, `app/models/`, `app/templates/`, `app/static/`, `tests/`, `config.py`, `wsgi.py`.

### 0.2 Flask Version Strategy (2026)
*   **0.2.1 Flask 3.1.x (Current Stable)**
    *   Native async support improvements, `stream_with_context` in async views 
    *   Session security fixes (GHSA-68rp-wp8r-4726) 
    *   `SECRET_KEY_FALLBACKS` for key rotation 
    *   Requires Python 3.9+ (Python 3.8 support dropped in 3.1.0) 
*   **0.2.2 Quart 0.20.x (ASGI Alternative)**
    *   Official Pallets project — ASGI reimplementation of Flask 
    *   True async concurrency, WebSockets, HTTP/2 support 
    *   **Migration path:** Find/replace `flask` → `quart`, add `async`/`await` keywords 
*   **0.2.3 When to Choose Flask vs Quart vs FastAPI**
    *   **Flask:** Traditional web apps, server-side rendering, session-based auth, tight control.
    *   **Quart:** Mainly async codebase, WebSockets, long-running requests, migrating from Flask to async 
    *   **FastAPI:** API-first, auto-docs, heavy async I/O, Pydantic validation.

---

## Tier 1: Flask Foundations
*Goal: Understand Flask's microframework philosophy and build your first app.*

### 1.1 Application Instance & Factory Pattern
*   **1.1.1 Creating the App:** `app = Flask(__name__)`.
*   **1.1.2 Application Factory Pattern:** `create_app(config_name)` — **mandatory for testing and modularity** 
    ```python
    def create_app(config=None):
        app = Flask(__name__)
        app.config.from_object('config.Config')
        if config:
            app.config.update(config)
        return app
    ```
*   **1.1.3 Configuration Management:** `config.py` with `Config`, `DevelopmentConfig`, `TestingConfig`, `ProductionConfig` classes.
*   **1.1.4 Environment Variables:** `python-dotenv` for `.env` files — never hardcode secrets 

### 1.2 Routing & Views
*   **1.2.1 Basic Routes:** `@app.route('/')`, `@app.route('/hello/<name>')`.
*   **1.2.2 HTTP Methods:** `@app.route('/login', methods=['GET', 'POST'])` or `@app.post('/login')` (shortcut since Flask 2.0) 
*   **1.2.3 Variable Rules:** `<string:name>`, `<int:id>`, `<float:price>`, `<path:filepath>`, `<uuid:identifier>`.
*   **1.2.4 URL Building:** `url_for('function_name', var=value)`.
*   **1.2.5 Request Object:** `request.method`, `request.args`, `request.form`, `request.files`, `request.json`, `request.headers`.
*   **1.2.6 Response Objects:** `make_response()`, `jsonify()`, `redirect()`, `abort()`.
*   **1.2.7 Async Views (Flask 2.0+):** `async def my_view(): ...` — runs in event loop per request 
    *   *Limitation:* Each request still ties up one worker; use Quart for true concurrency 

### 1.3 Templates with Jinja2
*   **1.3.1 Template Syntax:** `{{ variable }}`, `{% control_structures %}`, `{# comments #}`.
*   **1.3.2 Template Inheritance:** `{% extends %}`, `{% block %}`, `{% include %}`.
*   **1.3.3 Built-in Filters:** `safe`, `escape`, `length`, `default`, `truncate`, `date`.
*   **1.3.4 Custom Filters:** `@app.template_filter('my_filter')`.
*   **1.3.5 Context Processors:** `@app.context_processor` for global template variables.
*   **1.3.6 Macro:** `{% macro render_field(field) %}...{% endmacro %}`.

### 1.4 Static Files
*   **1.4.1 Static Folder:** `static/` directory, `url_for('static', filename='style.css')`.
*   **1.4.2 Static URL Path:** `static_url_path='/assets'`.
*   **1.4.3 WhiteNoise:** Serving static files in production.

---

## Tier 2: Blueprints & Application Structure
*Goal: Scale from single-file apps to modular, maintainable projects.*

### 2.1 Blueprints
*   **2.1.1 Creating Blueprints:** `bp = Blueprint('auth', __name__, url_prefix='/auth')`.
*   **2.1.2 Registering Blueprints:** `app.register_blueprint(bp)`.
*   **2.1.3 Blueprint Routes:** `@bp.route('/login')`.
*   **2.1.4 Nested Blueprints:** Blueprints within blueprints (Flask 2.0+) 
*   **2.1.5 Blueprint Resources:** Templates and static folders per blueprint.

### 2.2 Professional Project Structure
*   **2.2.1 Recommended Layout:**
    ```
    flask-app/
    ├── app/
    │   ├── __init__.py          # create_app factory
    │   ├── routes/
    │   │   ├── __init__.py
    │   │   ├── main.py
    │   │   └── auth.py
    │   ├── models/
    │   ├── templates/
    │   ├── static/
    │   └── forms/
    ├── tests/
    ├── config.py
    ├── wsgi.py                  # Entry point for Gunicorn
    ├── requirements.txt / pyproject.toml
    └── .env
    ```
    

### 2.3 Request Hooks & Context
*   **2.3.1 Before Request:** `@app.before_request` — run before each request.
*   **2.3.2 After Request:** `@app.after_request` — modify response before sending.
*   **2.3.3 Teardown:** `@app.teardown_request` — cleanup regardless of exceptions.
*   **2.3.4 Application Context:** `app.app_context()`, `current_app`, `g`.
*   **2.3.5 Request Context:** `request`, `session`.

---

## Tier 3: Forms & Data Validation
*Goal: Handle user input safely and efficiently.*

### 3.1 HTML Forms
*   **3.1.1 Form Handling:** `request.form.get('field')`, `request.form['field']`.
*   **3.1.2 File Uploads:** `request.files['file']`, `secure_filename()`, `save()`.
*   **3.1.3 CSRF Protection:** `Flask-WTF` for automatic CSRF token generation.

### 3.2 Flask-WTF
*   **3.2.1 Form Classes:** `class MyForm(FlaskForm): ...`
*   **3.2.2 Fields:** `StringField`, `PasswordField`, `EmailField`, `SelectField`, `FileField`.
*   **3.2.3 Validators:** `DataRequired()`, `Email()`, `Length()`, `EqualTo()`, `URL()`, custom validators.
*   **3.2.4 Rendering:** `form.hidden_tag()`, `form.field()`, `form.field.errors`.
*   **3.2.5 File Upload Validation:** `FileAllowed()`, `FileRequired()`.

### 3.3 API Data Validation (JSON)
*   **3.3.1 Manual Validation:** `request.get_json()`, manual checks.
*   **3.3.2 Marshmallow:** `Schema` classes for serialization/deserialization.
*   **3.3.3 Pydantic (Modern):** `BaseModel` for API validation — especially useful if migrating to FastAPI later.
*   **3.3.4 WTForms-JSON:** For JSON APIs with WTForms.

---

## Tier 4: Database Integration
*Goal: Persist data with SQLAlchemy and modern async patterns.*

### 4.1 SQLAlchemy 2.0 with Flask
*   **4.1.1 Flask-SQLAlchemy:** `db = SQLAlchemy(app)`, `db.Model`.
*   **4.1.2 Declarative Base (2.0 Style):**
    ```python
    from sqlalchemy.orm import Mapped, mapped_column
    class User(db.Model):
        __tablename__ = 'users'
        id: Mapped[int] = mapped_column(primary_key=True)
        email: Mapped[str] = mapped_column(unique=True)
    ```
    
*   **4.1.3 Relationships:** `db.relationship()`, `ForeignKey`, `backref`, `lazy` loading strategies.
*   **4.1.4 CRUD Operations:** `db.session.add()`, `db.session.commit()`, `db.session.rollback()`, `db.session.delete()`.
*   **4.1.5 Query Interface:** `Model.query`, `filter()`, `filter_by()`, `first()`, `all()`, `paginate()`.
*   **4.1.6 N+1 Prevention:** `joinedload()`, `selectinload()`, `lazy='selectin'`.

### 4.2 Database Migrations
*   **4.2.1 Flask-Migrate (Alembic):** `flask db init`, `flask db migrate`, `flask db upgrade`, `flask db downgrade`.
*   **4.2.2 Migration Best Practices:** Test migrations, avoid data migrations in auto-generated files.

### 4.3 Alternative Databases
*   **4.3.1 PostgreSQL:** `psycopg2-binary` or `psycopg[binary]` (psycopg 3) 
*   **4.3.2 MongoDB:** `Flask-PyMongo`, `mongoengine`.
*   **4.3.3 Redis:** `redis-py` for caching, sessions, rate limiting.
*   **4.3.4 SQLite:** Built-in, great for development and testing.

### 4.4 Async Database (Quart + asyncpg)
*   **4.4.1 Quart + asyncpg:** True async PostgreSQL for Quart apps.
*   **4.4.2 SQLAlchemy Async:** `create_async_engine`, `AsyncSession` with Quart.
*   **4.4.3 Beanie ODM:** Async MongoDB ODM for Quart/Flask async views 

---

## Tier 5: Authentication & Authorization
*Goal: Secure your Flask application with robust user management.*

### 5.1 Session-Based Authentication
*   **5.1.1 Flask-Login:** `login_user()`, `logout_user()`, `current_user`, `@login_required`.
*   **5.1.2 User Loader:** `@login_manager.user_loader`.
*   **5.1.3 Session Management:** `flask.session`, `PERMANENT_SESSION_LIFETIME`, `SESSION_TYPE`.
*   **5.1.4 Remember Me:** `login_user(user, remember=True)`.
*   **5.1.5 Session Security:** `SECRET_KEY`, `SESSION_COOKIE_SECURE`, `SESSION_COOKIE_HTTPONLY`, `SESSION_COOKIE_SAMESITE`.

### 5.2 Password Security
*   **5.2.1 Werkzeug Security:** `generate_password_hash()`, `check_password_hash()`.
*   **5.2.2 Bcrypt:** `Flask-Bcrypt` for alternative hashing.
*   **5.2.3 Argon2:** Modern password hashing (recommended for new projects).

### 5.3 OAuth & Social Authentication
*   **5.3.1 Flask-OAuthlib / Authlib:** OAuth2 client integration.
*   **5.3.2 Flask-Dance:** Simplified OAuth for Google, GitHub, Twitter.
*   **5.3.3 Flask-Social:** Social auth with SQLAlchemy integration.

### 5.4 JWT & API Authentication
*   **5.4.1 Flask-JWT-Extended:** `create_access_token()`, `@jwt_required()`, `get_jwt_identity()`.
*   **5.4.2 PyJWT:** Lower-level JWT handling.
*   **5.4.3 API Keys:** Custom header-based authentication for service-to-service.

### 5.5 Role-Based Access Control (RBAC)
*   **5.5.1 Flask-Principal:** Identity, permission, and role management.
*   **5.5.2 Custom Decorators:** `@admin_required`, `@permission_required`.
*   **5.5.3 Flask-User:** Combined user management, roles, and profiles.

---

## Tier 6: REST API Development
*Goal: Build robust, versioned APIs with Flask.*

### 6.1 Plain Flask APIs
*   **6.1.1 JSON Responses:** `jsonify()`, returning dicts (Flask 2.0+ auto-jsonifies) 
*   **6.1.2 Status Codes:** `return jsonify(data), 201`.
*   **6.1.3 Content Negotiation:** `request.accept_mimetypes`.
*   **6.1.4 Error Handling:** Custom error handlers, consistent error response format.

### 6.2 Flask-RESTful
*   **6.2.1 Resources:** `class UserAPI(Resource):`, `get()`, `post()`, `put()`, `delete()`.
*   **6.2.2 Request Parsing:** `reqparse.RequestParser()`, `add_argument()`.
*   **6.2.3 Output Marshalling:** `fields`, `marshal_with()`.
*   **6.2.4 When to Use:** Medium-sized APIs needing consistent structure 

### 6.3 Flask-RESTX (Successor to Flask-RESTful)
*   **6.3.1 Swagger Documentation:** Auto-generated API docs.
*   **6.3.2 Namespaces:** `api.namespace('users', path='/users')`.
*   **6.3.3 Models:** `api.model('User', { ... })`.

### 6.4 API Design Patterns
*   **6.4.1 Versioning:** URL path (`/v1/`), header-based, content negotiation.
*   **6.4.2 Pagination:** Offset/limit, cursor-based.
*   **6.4.3 Filtering & Sorting:** Query parameters.
*   **6.4.4 HATEOAS:** Hypermedia links in responses.
*   **6.4.5 Rate Limiting:** `Flask-Limiter` with Redis backend.

---

## Tier 7: Async, WebSockets & Real-Time
*Goal: Handle concurrent I/O and real-time communication.*

### 7.1 Flask Async Support
*   **7.1.1 Async Views:** `async def my_view(): ...` — available since Flask 2.0 
*   **7.1.2 Async Hooks:** `before_request`, `after_request`, teardown can be async 
*   **7.1.3 Async Signals:** Signal subscribers can be async functions 
*   **7.1.4 Limitations:** Each request still ties up one worker; background tasks cancelled when view completes 
*   **7.1.5 When to Use Async in Flask:** Multiple concurrent I/O calls within a single view (e.g., multiple API requests) 

### 7.2 Quart for True Async
*   **7.2.1 Quart Basics:** `from quart import Quart` — nearly identical API to Flask 
*   **7.2.2 True Concurrency:** Single worker handles many concurrent requests via asyncio 
*   **7.2.3 WebSockets:** `@app.websocket('/ws')`, `websocket.send()`, `websocket.receive()` 
*   **7.2.4 HTTP/2:** Native support via Hypercorn 
*   **7.2.5 Streaming:** Request/response streaming without blocking.
*   **7.2.6 Migration from Flask:** Find/replace `flask` → `quart`, add `async`/`await` 

### 7.3 WebSockets with Flask-SocketIO
*   **7.3.1 SocketIO Setup:** `SocketIO(app)`, `@socketio.on('message')`.
*   **7.3.2 Rooms & Namespaces:** `join_room()`, `leave_room()`, `emit(room=...)`.
*   **7.3.3 Background Tasks:** `socketio.start_background_task()`.
*   **7.3.4 Redis Adapter:** For multi-instance WebSocket broadcasting.

### 7.4 Server-Sent Events (SSE)
*   **7.4.1 Flask SSE:** `Response` with `mimetype='text/event-stream'`.
*   **7.4.2 Generator Functions:** `yield` for streaming data.
*   **7.4.3 Use Cases:** Live notifications, progress bars, real-time metrics.

---

## Tier 8: Testing & Quality Assurance
*Goal: Build confidence with comprehensive, maintainable tests.*

### 8.1 pytest with Flask
*   **8.1.1 Application Factory Fixture:**
    ```python
    @pytest.fixture()
    def app():
        app = create_app()
        app.config.update({"TESTING": True, "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:"})
        with app.app_context():
            db.create_all()
            yield app
            db.drop_all()
    ```
    
*   **8.1.2 Test Client Fixture:**
    ```python
    @pytest.fixture()
    def client(app):
        return app.test_client()
    ```
    
*   **8.1.3 CLI Runner Fixture:**
    ```python
    @pytest.fixture()
    def runner(app):
        return app.test_cli_runner()
    ```
    
*   **8.1.4 `pytest-flask`:** Pre-built fixtures for app, client, config, live server 

### 8.2 Test Patterns
*   **8.2.1 Unit Tests:** Test individual functions, models, forms.
*   **8.2.2 Integration Tests:** Test routes, database interactions.
*   **8.2.3 Functional Tests:** End-to-end request/response testing.
*   **8.2.4 Factory Boy:** Generate test data for database models 
*   **8.2.5 Mocking:** `unittest.mock`, `pytest-mock`, `responses` for HTTP mocking.
*   **8.2.6 Coverage:** `pytest-cov`, aim for 80%+ coverage.

### 8.3 Code Quality
*   **8.3.1 `ruff`:** All-in-one linter/formatter (replaces flake8, Black, isort).
*   **8.3.2 `mypy`:** Type checking for Flask apps.
*   **8.3.3 `pre-commit`:** Git hooks for automated quality checks.
*   **8.3.4 `bandit`:** Security linting.

---

## Tier 9: Caching, Sessions & Performance
*Goal: Optimize your Flask application for scale.*

### 9.1 Caching
*   **9.1.1 Flask-Caching:** `cache.cached(timeout=60)`, `memoize`.
*   **9.1.2 Redis Cache:** `CACHE_TYPE = 'RedisCache'`, `CACHE_REDIS_URL`.
*   **9.1.3 Cache Strategies:** Page caching, fragment caching, query result caching.
*   **9.1.4 Cache Invalidation:** Keys, tags, time-based expiration.

### 9.2 Session Backends
*   **9.2.1 Server-Side Sessions:** `Flask-Session` with Redis, Memcached, or database.
*   **9.2.2 JWT Sessions:** Stateless sessions for APIs.
*   **9.2.3 Session Security:** `SESSION_COOKIE_SECURE`, `PERMANENT_SESSION_LIFETIME`.

### 9.3 Performance Optimization
*   **9.3.1 Database Optimization:** Indexing, query optimization, connection pooling.
*   **9.3.2 N+1 Query Prevention:** Eager loading with SQLAlchemy.
*   **9.3.3 Gzip Compression:** `Flask-Compress`.
*   **9.3.4 Profiling:** `Flask-Profiler`, `cProfile`, `line_profiler`.
*   **9.3.5 Throughput:** ~3,200 req/s with Gunicorn + 9 workers on 4-core VPS for simple JSON 

---

## Tier 10: Security & Hardening
*Goal: Protect your Flask application against common vulnerabilities.*

### 10.1 Built-in Security
*   **10.1.1 CSRF Protection:** `Flask-WTF` auto-generates tokens.
*   **10.1.2 XSS Prevention:** Auto-escaping in Jinja2, `|safe` filter (use with caution).
*   **10.1.3 SQL Injection:** SQLAlchemy ORM parameterization, avoid raw SQL.
*   **10.1.4 Clickjacking:** `X-Frame-Options` header.
*   **10.1.5 Content Security Policy:** `Flask-Talisman`.
*   **10.1.6 HTTPS:** `SESSION_COOKIE_SECURE = True`, HSTS headers.

### 10.2 Advanced Security
*   **10.2.1 Rate Limiting:** `Flask-Limiter` with Redis.
*   **10.2.2 Brute Force Protection:** `Flask-Limiter`, account lockout.
*   **10.2.3 Input Sanitization:** `bleach` for HTML, custom validators.
*   **10.2.4 Dependency Scanning:** `safety`, `pip-audit`, Snyk.
*   **10.2.5 Secret Management:** HashiCorp Vault, AWS Secrets Manager, `.env` files (never commit).

---

## Tier 11: Background Tasks & Job Queues
*Goal: Handle asynchronous work outside the request cycle.*

### 11.1 Celery with Flask
*   **11.1.1 Setup:** Celery + Redis/RabbitMQ broker.
*   **11.1.2 Task Definition:** `@celery.task`, `delay()`, `apply_async()`.
*   **11.1.3 Integration:** Trigger from Flask views.
*   **11.1.4 Flower:** Web-based monitoring.
*   **11.1.5 Flask-CeleryExt:** Simplified Celery-Flask integration.

### 11.2 Alternative Task Queues
*   **11.2.1 `rq` (Redis Queue):** Simple, Redis-backed, `Queue`, `enqueue()`.
*   **11.2.2 `dramatiq`:** Middleware-based, Redis/RabbitMQ.
*   **11.2.3 `huey`:** Lightweight, SQLite/Redis/File backends.
*   **11.2.4 APScheduler:** In-process cron-like scheduling.
*   **11.2.5 Quart Background Tasks:** `asyncio.create_task()` with Quart's persistent event loop 

---

## Tier 12: Deployment & Production
*Goal: Ship your Flask application with confidence.*

### 12.1 WSGI Servers
*   **12.1.1 Gunicorn:** `gunicorn -w 4 -b 0.0.0.0:5000 wsgi:app` — production standard.
*   **12.1.2 uWSGI:** Alternative WSGI server, more configuration options.
*   **12.1.3 mod_wsgi:** Apache integration (legacy).

### 12.2 ASGI Servers (for Quart)
*   **12.2.1 Hypercorn:** Recommended for Quart, HTTP/2 + WebSocket support 
*   **12.2.2 Uvicorn:** ASGI server, works with Quart via adapter.
*   **12.2.3 Daphne:** Django Channels' server, works with Quart.

### 12.3 Containerization
*   **12.3.1 Dockerfile:** Multi-stage builds, non-root user, `.dockerignore`.
*   **12.3.2 `uv` in Docker:** `UV_COMPILE_BYTECODE=1`, cache mounts.
*   **12.3.3 Docker Compose:** App, DB, Redis, Celery worker services.

### 12.4 Cloud Deployment
*   **12.4.1 PaaS:** Heroku, PythonAnywhere, DigitalOcean App Platform, Render, Fly.io.
*   **12.4.2 IaaS:** AWS (EC2, ECS, Elastic Beanstalk), GCP, Azure.
*   **12.4.3 Serverless:** AWS Lambda (Zappa, Serverless WSGI), Google Cloud Run.
*   **12.4.4 CI/CD:** GitHub Actions, GitLab CI with `uv` integration.

### 12.5 Reverse Proxy & SSL
*   **12.5.1 Nginx:** Static files, SSL termination, rate limiting, load balancing.
*   **12.5.2 Traefik:** Cloud-native reverse proxy, automatic SSL.
*   **12.5.3 Caddy:** Automatic HTTPS, simple configuration.

---

## Tier 13: Advanced Patterns & Architecture
*Goal: Build enterprise-grade Flask applications.*

### 13.1 Design Patterns
*   **13.1.1 Repository Pattern:** Abstract data access layer.
*   **13.1.2 Service Layer:** Business logic outside views.
*   **13.1.3 Unit of Work:** Transaction boundary management.
*   **13.1.4 Dependency Injection:** `Flask-Injector`, manual DI.

### 13.2 Microservices with Flask
*   **13.2.1 Service Boundaries:** Domain-driven design for microservices.
*   **13.2.2 Inter-Service Communication:** REST APIs, gRPC, message queues.
*   **13.2.3 API Gateway:** Kong, Ambassador, custom Flask gateway.
*   **13.2.4 Service Discovery:** Consul, Eureka, Kubernetes DNS.

### 13.3 Event-Driven Architecture
*   **13.3.1 Message Brokers:** RabbitMQ, Kafka, Redis Pub/Sub.
*   **13.3.2 Event Sourcing:** `eventsourcing` library.
*   **13.3.3 CQRS:** Separate read/write models.

### 13.4 Internationalization (i18n)
*   **13.4.1 Flask-Babel:** `gettext`, `lazy_gettext`, `BABEL_DEFAULT_LOCALE`.
*   **13.4.2 Translation Workflow:** `pybabel extract`, `pybabel init`, `pybabel compile`.
*   **13.4.3 RTL Support:** Right-to-left languages, CSS considerations.

### 13.5 Custom Extensions
*   **13.5.1 Flask Extension Development:** `init_app()` pattern.
*   **13.5.2 Signals:** `blinker` for decoupled event handling.
*   **13.5.3 CLI Commands:** `flask.cli.AppGroup`, custom management commands.

---

## 🚀 Quick-Start: Your First Modern Flask Project

```bash
# 1. Install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Create project
mkdir myflask && cd myflask
uv init --python 3.14
uv add flask gunicorn python-dotenv
uv add --dev pytest ruff mypy

# 3. Create app factory
cat > app/__init__.py << 'EOF'
from flask import Flask
from config import Config

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    @app.route('/')
    def hello():
        return {'message': 'Hello, Flask 2026!'}
    
    return app
EOF

# 4. Create config
cat > config.py << 'EOF'
import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-key')
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', 'sqlite:///app.db')
EOF

# 5. Create entry point
cat > wsgi.py << 'EOF'
from app import create_app

app = create_app()
EOF

# 6. Run development server
uv run flask --app wsgi:app run --debug

# 7. Run production server
uv run gunicorn -w 4 -b 0.0.0.0:5000 wsgi:app
```

---

## Key Enhancements Over Standard Flask Tutorials

| Area | Traditional Approach | This 2026 Roadmap |
|------|-------------------|-------------------|
| **Tooling** | pip, virtualenv, requirements.txt | **`uv`** — unified, fast, lockfile-based |
| **Linting** | flake8, Black, isort | **`Ruff`** — all-in-one, 10–100x faster |
| **Python Version** | 3.8–3.10 | **3.12–3.14** with free-threading support |
| **Flask Version** | 2.x or 3.0 | **3.1.x** — async improvements, security fixes |
| **Async** | Not covered or limited | **Flask async + Quart** — full async path |
| **Project Structure** | Single file or basic | **Factory pattern + Blueprints** — production-ready  |
| **APIs** | Plain Flask or Flask-RESTful | **Flask-RESTX + modern patterns** |
| **Testing** | unittest | **pytest + fixtures + factory pattern**  |
| **Deployment** | Basic Heroku | **Docker + `uv` + multi-stage + cloud-native** |
| **ASGI Option** | None | **Quart + Hypercorn** — true async, WebSockets, HTTP/2  |

This roadmap positions you to build **modern, scalable Flask applications** — from traditional server-rendered apps to async APIs with Quart — using the 2026 ecosystem's best practices. Let me know if you want me to expand any tier or add project-based learning paths!