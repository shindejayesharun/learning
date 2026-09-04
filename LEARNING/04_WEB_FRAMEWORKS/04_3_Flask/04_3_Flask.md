# 04_3_Flask - Master Book Index & Roadmap

---

## Part I: Core Fundamentals & Micro-Framework Architecture

### 1. Introduction to Flask & Design Philosophy
- The Micro-Framework Philosophy: Explicit, Lightweight, Highly Extensible
- Core Technical Stack: Werkzeug (WSGI Utility Toolkit) + Jinja2 (Templating Engine)
- WSGI (Web Server Gateway Interface) Specification & HTTP Request Flow
- Comparing Flask with FastAPI & Django (Micro vs Full-Stack vs Async-first)

### 2. Environment Setup & First Application
- Python Environment Setup (`uv`, `poetry`, `venv`)
- Installing Flask & Dependency Management
- The Minimal Flask Application (`Flask(__name__)`)
- Development Server & Debug Mode (`flask run`, `debug=True`, Werkzeug Interactive Debugger)
- Command Line Interface (CLI) Customization (`@app.cli.command()`, `click` integration)

### 3. Application Context & Request Context
- Context Mechanics in Flask (Thread-local / Asyncio Context Locals)
- The Application Context (`current_app`, `g` object)
  - Purpose of `g` (Per-request global storage)
  - Pushing application context manually (`app.app_context()`)
- The Request Context (`request`, `session`)
  - `request` Object Properties (args, form, json, headers, cookies, files, method, url)
  - Request context lifespan & automatic teardown
- Common Context Errors (`RuntimeError: Working outside of application context`)

---

## Part II: Routing, Blueprints & Modular Application Architecture

### 4. Routing & Request Dispatching
- Route Definition (`@app.route()`)
- Dynamic URL Parameters & Converters (`string`, `int`, `float`, `path`, `uuid`, custom converters)
- HTTP Method Specification (`methods=['GET', 'POST', 'PUT', 'DELETE', 'PATCH']`)
- URL Building (`url_for()`) & Reverse Resolution
- Handling Query Strings & Request Bodies (JSON, Form Data)
- HTTP Redirects (`redirect()`, `abort()`)

### 5. Application Factory Pattern & Configuration
- Why Use Application Factories (`create_app()`)
- Environmental Configuration Management
  - Class-based Configs (`DevelopmentConfig`, `TestingConfig`, `ProductionConfig`)
  - Loading from Objects (`app.config.from_object()`)
  - Loading from Environment Variables (`app.config.from_prefixed_env()`, `.env`)
- Instance Folders & Sensitive Configuration Protection

### 6. Modular Architecture with Blueprints
- Conceptual Foundations of Blueprints
- Creating & Structuring Blueprints (`Blueprint('auth', __name__)`)
- Registering Blueprints with Application Factory (`app.register_blueprint()`)
- Blueprint-level URL Prefixes, Subdomains, Static Files, and Template Folders
- Blueprint-level Interceptors & Error Handlers

---

## Part III: Database Integration & Data Modeling

### 7. Relational Databases with Flask-SQLAlchemy
- Introduction to `Flask-SQLAlchemy` (ORM integration)
- Database Connection URI Configuration
- Defining Models (`db.Model`, `db.Column`, `db.Integer`, `db.String`, `db.DateTime`)
- Model Relationships
  - One-to-Many (`db.relationship`, `db.ForeignKey`, `backref` vs `back_populates`)
  - Many-to-Many (`db.Table` association tables)
  - One-to-One Relationships
- CRUD Operations & Querying (`db.session.add()`, `db.session.commit()`, `db.session.rollback()`)
- SQLAlchemy 2.0 Style Querying in Flask (`db.session.execute(db.select(...))`)

### 8. Database Versioning & Migrations with Flask-Migrate
- Schema Migration Tooling (`Flask-Migrate` powered by Alembic)
- Initialization & Configuration (`flask db init`)
- Generating Auto-migrations (`flask db migrate -m "message"`)
- Applying & Downgrading Migrations (`flask db upgrade`, `flask db downgrade`)
- Handling Database Schema Evolution in Team Workflows

### 9. NoSQL Databases & Alternative ORMs
- MongoDB Integration with `Flask-PyMongo` or `MongoEngine`
- Redis Integration for Caching & Temporary Data Storage
- Serializers & Schemas: Integrating `Marshmallow` or `Pydantic` for Validation and Serialization

---

## Part IV: Request Handling, Forms & Templating Engine

### 10. Jinja2 Templating Engine
- Jinja2 Architecture & Syntax Basics
- Expression Interpolation (`{{ variable }}`) & Comments (`{# #}`)
- Control Flow (`{% if %}`, `{% for %}`, `{% else %}`)
- Template Inheritance (`{% extends %}`, `{% block %}`)
- Jinja2 Filters (`| upper`, `| length`, `| default`, writing custom filters)
- Template Macros (Reusable template components)
- Context Processors (`@app.context_processor` for inject global variables into templates)

### 11. Form Processing & Validation with Flask-WTF
- Web Forms & WTForms Framework Integration
- Defining Form Classes (`FlaskForm`, `StringField`, `PasswordField`, `SubmitField`)
- Form Validation Rules (`DataRequired`, `Email`, `Length`, `EqualTo`, Custom Field Validation)
- Rendering Forms in Jinja2 Templates
- Handling Form Submissions in Views (`validate_on_submit()`)
- Cross-Site Request Forgery (CSRF) Protection Engine in Forms

### 12. File Uploads & File Management
- Handling Multipart Form Data
- File Upload Validation (File extension checking, MIME type verification)
- Secure Filename Sanitization (`werkzeug.utils.secure_filename`)
- File Storage Strategies (Local disk, AWS S3 / Cloud Storage Integration)
- Serving Uploaded Static/Media Files

---

## Part V: Security, Authentication & Session Management

### 13. Session Engine & Cookie Security
- Flask Session Architecture (Client-side Cryptographically Signed Cookies)
- Setting & Reading Session Data (`session['user_id'] = 1`)
- Secret Key Configuration (`SECRET_KEY`) & Cryptographic Signing
- Server-Side Sessions with `Flask-Session` (Redis, Memcached, Database backends)
- Session Security (Cookie Lifetime, `httponly`, `secure`, `samesite`)

### 14. User Authentication with Flask-Login
- Flask-Login Extension Setup & Integration
- User Model Requirements (`UserMixin`, `is_authenticated`, `is_active`, `get_id()`)
- User Loader Callback (`@login_manager.user_loader`)
- Authentication Flow (Login, Logout, `login_user()`, `logout_user()`)
- Protecting Views with `@login_required`
- Password Hashing & Verification (`werkzeug.security.generate_password_hash`, `check_password_hash`, Passlib)

### 15. Web Security & Attack Mitigation
- Cross-Site Scripting (XSS) Prevention & Auto-escaping
- Cross-Site Request Forgery (CSRF) Protection with `Flask-WTF` / `SeaSurf`
- Cross-Origin Resource Sharing (CORS) with `Flask-CORS`
- Rate Limiting with `Flask-Limiter`
- Security HTTP Response Headers (Talisman extension integration for HSTS, CSP)

---

## Part VI: RESTful API Engineering & WebSockets

### 16. Building Native REST APIs in Flask
- Designing JSON APIs in Flask (`jsonify()`, `make_response()`)
- Custom Serialization with Marshmallow Schemas (`Schema`, `fields`, `post_dump`, `pre_load`)
- Status Codes & Standardized API Error Payload Structures
- Request Validation with Marshmallow / Pydantic in API Endpoints

### 17. REST API Extensions & Documentation
- Building APIs with `Flask-RESTful` (Resources, Request Parsing, Api object)
- Modern REST Extensions: `Flask-Smorest` & `Flask-RESTX`
- Automated OpenAPI (Swagger UI) Specification Generation
- JWT Authentication for APIs with `Flask-JWT-Extended`
  - Creating & Verifying Access/Refresh Tokens
  - Protecting API Routes (`@jwt_required()`)
  - Token Revocation & Blocklist Implementation

### 18. Asynchronous Flask & Real-Time Communication
- Asynchronous Views in Flask 2.0+ (`async def` routes with `asgiref`)
- ASGI Wrapping for Production Async Execution
- Real-time WebSockets with `Flask-SocketIO`
  - Connecting Client & Server (`SocketIO(app)`)
  - Event Listeners (`@socketio.on('message')`) & Emitting Events (`emit()`, `send()`)
  - Rooms, Namespaces, and Redis Message Broker Scaling

---

## Part VII: Middleware, Error Handling & Background Tasks

### 19. Request Hooks & WSGI Middleware
- Request Lifecycle Hooks
  - `@app.before_request`
  - `@app.after_request`
  - `@app.teardown_request`
  - `@app.teardown_appcontext`
- Custom WSGI Middleware Wrappers (Wrapping `app.wsgi_app`)
- Request Logging & Performance Timing Middleware

### 20. Error Handling & Custom Error Pages
- Registering Exception Handlers (`@app.errorhandler(404)`, `@app.errorhandler(500)`)
- Catching Custom Application Exceptions
- Overriding HTTP Error Responses for APIs vs HTML Templates
- Graceful Fallbacks & Database Rollback on Unhandled Errors

### 21. Asynchronous Background Tasks with Celery
- Integrating Celery with Flask Application Factory
- Creating a Celery Context-Aware Task Wrapper
- Defining & Invoking Background Tasks (`task.delay()`)
- Scheduling Periodic Tasks with Celery Beat

---

## Part VIII: Testing, Optimization & Production Deployment

### 22. Automated Testing Strategies
- Test Configuration with `pytest`
- Application & Request Context Fixtures
- Flask Test Client (`app.test_client()`) Usage for Endpoint Testing
- Testing Database Operations with In-Memory SQLite Fixtures
- Mocking External Services (`unittest.mock`, `pytest-mock`)
- Code Coverage Analysis (`coverage run -m pytest`)

### 23. Performance Tuning & Caching
- Caching with `Flask-Caching` (In-Memory, Redis, Memcached)
- View Caching (`@cache.cached(timeout=60)`) & Function Result Caching (`@cache.memoize()`)
- Database Query Optimization & Profiling (Flask-DebugToolbar)
- Static Asset Minification & Bundling (`Flask-Assets`)

### 24. Production Deployment & Containerization
- Production WSGI Servers
  - Gunicorn Configuration & Worker Selection (sync vs gevent vs async)
  - uWSGI & Waitress Alternatives
- Reverse Proxy Configuration (Nginx / Caddy)
  - Static File Offloading
  - SSL/TLS Termination
  - Proxying WSGI Traffic via Unix Sockets or HTTP
- Docker Containerization (Multi-stage Dockerfiles, Docker Compose stack for Flask + Postgres + Redis + Celery + Nginx)
- Health Check Endpoints & Logging Aggregation (Sentry, Structlog)
