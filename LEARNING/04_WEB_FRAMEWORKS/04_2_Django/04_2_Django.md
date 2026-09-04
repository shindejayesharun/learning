# 04_2_Django - Master Book Index & Roadmap

---

## Part I: Framework Foundations & Django Architecture

### 1. Introduction to Django & Ecosystem Architecture
- Django Design Philosophy: Battery-Included, DRY (Don't Repeat Yourself), Explicit over Implicit
- The Model-View-Template (MVT) Architectural Pattern vs Model-View-Controller (MVC)
- WSGI (Web Server Gateway Interface) & ASGI (Asynchronous Server Gateway Interface) Standards
- Django Ecosystem Overview (Django Admin, ORM, Auth, Forms, Templates, DRF, Channels)

### 2. Environment Setup & Project Engineering
- Environment Management & Package Tooling (`uv`, `poetry`, `pipenv`, `venv`)
- Initializing Django Projects (`django-admin startproject`, `django-admin startapp`)
- Project Configuration Architecture
  - Single `settings.py` vs Split Settings (`settings/base.py`, `settings/local.py`, `settings/production.py`)
  - Environment Variable Parsing (`django-environ`, `python-decouple`)
- Directory Organization Strategies (Domain-centric apps vs Technical layer structure)

### 3. Request-Response Lifecycle & Routing
- Django Request-Response Pipeline (WSGI/ASGI Handler -> Middleware -> URL Resolver -> View -> Middleware -> Response)
- URL Routing Engine (`urls.py`)
  - Path Matchers & Converters (`str`, `int`, `slug`, `uuid`, `path`, custom path converters)
  - Regular Expressions (`re_path`)
  - URL Namespacing & Reverse Resolution (`reverse()`, `{% url %}`)
  - Including App-level Route Specs (`include()`)

---

## Part II: Models & Database Layer (Django ORM)

### 4. Model Definition & Field Types
- Declaring Models & Database Mapping (`django.db.models.Model`)
- Core Field Types (Numeric, String, Text, Date/Time, Boolean, JSONField, FileField, ImageField)
- Field Options (`null`, `blank`, `default`, `choices`, `db_index`, `unique`, `editable`, `verbose_name`)
- Model Meta Options (`db_table`, `ordering`, `indexes`, `constraints`, `unique_together`, `abstract`, `proxy`)
- Primary Keys & Auto-increment Options (BigAutoField, UUIDField)

### 5. Model Relationships & Schema Design
- One-to-Many Relationships (`ForeignKey`, `on_delete` behaviors: CASCADE, PROTECT, SET_NULL, DO_NOTHING)
- One-to-One Relationships (`OneToOneField`)
- Many-to-Many Relationships (`ManyToManyField`, custom intermediate models with `through`)
- Generic Relationships (`GenericForeignKey`, `GenericRelation`, ContentType framework)
- Model Inheritance Strategies
  - Abstract Base Classes
  - Multi-table Inheritance
  - Proxy Models

### 6. Database Migrations Engine
- Migration Fundamentals (`makemigrations`, `migrate`, `showmigrations`, `sqlmigrate`)
- Migration File Structure & Dependencies
- Schema Changes vs Data Migrations (`RunPython`, `RunSQL`)
- Managing Conflicts & Merging Migrations (`alembic` comparison, `merge`)
- Squashing Migrations & Production Zero-Downtime Deployment Practices

### 7. Django ORM Querying & Optimization
- Lazy QuerySet Evaluation & Execution Triggers
- Filtering & Field Lookups (`filter()`, `exclude()`, exact, contains, in, gt, range, date lookups)
- Complex Queries with `Q` Objects (AND, OR, NOT operations)
- Database Expressions & Atomic Updates with `F` Expressions
- Aggregation & Annotation (`aggregate()`, `annotate()`, Count, Sum, Avg, Max, Min)
- Optimizing N+1 Database Queries
  - `select_related()` (SQL JOINs for Single-valued relationships)
  - `prefetch_related()` (Separate Queries & Python Joining for Multi-valued relationships)
  - Prefetch Objects & Custom Querysets
- QuerySet Optimization (`only()`, `defer()`, `values()`, `values_list()`, `exists()`, `count()`)
- Raw SQL Execution (`raw()`, `connection.cursor()`)
- Custom Model Managers & Custom QuerySet Classes

---

## Part III: Views, Forms & Templates

### 8. Function-Based Views (FBVs) & Request/Response Objects
- Handling HTTP Requests (`HttpRequest` object parameters, GET, POST, FILES, META, headers)
- Returning Responses (`HttpResponse`, `JsonResponse`, `HttpResponseRedirect`, `FileResponse`)
- Render Helpers (`render()`, `redirect()`, `get_object_or_404()`)
- HTTP Decorators (`@require_http_methods`, `@require_GET`, `@require_POST`)

### 9. Class-Based Views (CBVs)
- Mechanics of Class-Based Views (`View`, `as_view()`, `dispatch()`)
- Built-in Generic Display Views (`TemplateView`, `RedirectView`, `ListView`, `DetailView`)
- Generic Editing Views (`FormView`, `CreateView`, `UpdateView`, `DeleteView`)
- Mixins Architecture (`LoginRequiredMixin`, `PermissionRequiredMixin`, Custom Mixins)
- Method Overriding (`get_queryset()`, `get_context_data()`, `form_valid()`, `get_object()`)

### 10. Forms & ModelForms
- Django Form Processing Lifecycle (Unbound vs Bound Forms, Is_valid check, Cleaned Data)
- Form Field Types, Widgets, and HTML Rendering
- Validation Architecture
  - Field-level validation (`clean_<fieldname>()`)
  - Form-level cross-field validation (`clean()`)
  - Custom Validator Functions
- `ModelForm` Unification (Auto-generating forms from models, `Meta.fields`, `Meta.exclude`)
- Formsets & Inline Formsets (Processing multiple forms simultaneously)

### 11. Django Template Engine (MVT Front-End)
- Template Syntax: Variables, Tags (`{% %}`), Filters (`|`), and Comments
- Template Inheritance (`{% extends %}`, `{% block %}`)
- Control Flow (`{% if %}`, `{% for %}`, `{% empty %}`)
- Built-in & Custom Template Tags / Custom Template Filters
- Context Processors (Global template context variables)
- Static Files Management (`{% static %}`, `STATIC_URL`, `STATIC_ROOT`, `STATICFILES_DIRS`, `collectstatic`)
- Media Files Upload & Storage Backends (`MEDIA_URL`, `MEDIA_ROOT`, AWS S3 / Cloud Storage via `django-storages`)

---

## Part IV: Authentication, Security & Permissions

### 12. Django Authentication System
- Default User Model & Authentication Architecture
- Extending User Models: `AbstractUser` vs `AbstractBaseUser` vs OneToOne Profile Model
- Authentication Functions (`authenticate()`, `login()`, `logout()`)
- Session Engine & Cookie Management (Database sessions, Cached sessions, Cookie sessions)
- Password Management (Hashing algorithms: PBKDF2, Argon2, password validation rules, reset flows)

### 13. Authorization, Groups & Permissions
- Built-in Permission Framework (`add_`, `change_`, `delete_`, `view_` model permissions)
- Assigning Permissions to Users & Groups
- Custom Model Permissions & Programmatic Permission Checks (`user.has_perm()`)
- Object-Level Permissions (Integration with `django-guardian`)

### 14. Django Security Architecture
- Cross-Site Request Forgery (CSRF) Protection (`{% csrf_token %}`, `@csrf_exempt`, CSRF cookie handling)
- Cross-Site Scripting (XSS) Prevention & Automatic HTML Escaping
- SQL Injection Protection (ORM Parameterization & Safe Raw Queries)
- Security Middleware & HTTP Headers (`SecurityMiddleware`, HSTS, X-Content-Type-Options, X-Frame-Options)
- Clickjacking Protection (`XFrameOptionsMiddleware`)
- SSL/TLS Configuration & Secure Cookies (`SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE`)

---

## Part V: Django REST Framework (DRF) & API Engineering

### 15. DRF Architecture & Serializers
- Introduction to Django REST Framework (DRF) Architectural Pipeline
- Serializers (`Serializer` vs `ModelSerializer`)
- Serializer Fields, Field Mapping, and Validation (`validate_<field>()`, `validate()`)
- Nested Serialization & Writable Nested Serializers
- Serializer Method Fields (`SerializerMethodField`) & Performance Impact

### 16. DRF Views & ViewSets
- API Views (`@api_view` decorator, `APIView` class)
- Generic API Views (`ListAPIView`, `RetrieveUpdateDestroyAPIView`, etc.)
- ViewSets (`ViewSet`, `GenericViewSet`, `ModelViewSet`, `ReadOnlyModelViewSet`)
- Routers (`SimpleRouter`, `DefaultRouter`, `@action` decorator for extra routes)

### 17. DRF Authentication, Permissions & Throttling
- Authentication Schemes (SessionAuth, BasicAuth, TokenAuth)
- JWT Authentication with `djangorestframework-simplejwt` (Access & Refresh tokens)
- DRF Permissions (`AllowAny`, `IsAuthenticated`, `IsAdminUser`, `IsAuthenticatedOrReadOnly`)
- Custom Permission Classes (`BasePermission`, `has_permission()`, `has_object_permission()`)
- Throttling & Rate Limiting (`AnonRateThrottle`, `UserRateThrottle`, Custom Throttles)

### 18. Pagination, Filtering, Search & API Versioning
- DRF Pagination Schemes (`PageNumberPagination`, `LimitOffsetPagination`, `CursorPagination`)
- Filtering & Searching (`django-filter` integration, `SearchFilter`, `OrderingFilter`)
- API Versioning Strategies (URLPathVersioning, NamespaceVersioning, AcceptHeaderVersioning)
- Schema Generation & API Documentation (`drf-spectacular`, OpenAPI 3.0, Swagger UI)

---

## Part VI: Async Django & Real-Time Systems

### 19. Async Django & ASGI
- Django ASGI Architecture & `asgi.py` Configuration
- Asynchronous Views (`async def my_view(request)`)
- Async ORM Queries (`aaget()`, `afilter()`, `acreate()`, `aexists()`, `acount()`)
- Mixing Sync & Async Code (`sync_to_async`, `async_to_sync` via `asgiref`)

### 20. Django Channels & WebSockets
- Introduction to Django Channels & ASGI Server (Daphne, Uvicorn)
- Consumers Architecture (`SyncConsumer`, `AsyncConsumer`, `WebsocketConsumer`, `AsyncWebsocketConsumer`)
- Routing WebSockets (`ProtocolTypeRouter`, `URLRouter`)
- Channel Layers & Redis Backend (`channels_redis`)
- Real-time Group Messaging & Pub/Sub Communication

### 21. Distributed Background Tasks & Job Queues
- Background Processing with Celery & Django
- Message Brokers Selection (Redis, RabbitMQ)
- Defining Celery Tasks (`@shared_task`) & Task Execution
- Periodic Tasks with Celery Beat
- Monitoring Tasks with Flower

---

## Part VII: Middleware, Signals & Caching

### 22. Custom Middleware Development
- Middleware Execution Order & Call Stack
- Writing Function-Based & Class-Based Middleware (`__call__`, `__init__`)
- Request/Response Hooks (`process_view()`, `process_exception()`, `process_template_response()`)
- Async Middleware Creation (`__acall__`)

### 23. Django Signals Framework
- Event-driven Signals in Django (`pre_save`, `post_save`, `pre_delete`, `post_delete`, `m2m_changed`, `request_started`)
- Signal Receivers (`@receiver` decorator) & Signal Dispatching
- Signal Best Practices: Avoiding Hidden Side-effects vs Explicit Service Methods

### 24. Caching Framework & Performance Enhancement
- Cache Backends (Redis, Memcached, Database, File-based, In-Memory)
- Caching Strategies
  - Per-site Caching
  - Per-view Caching (`@cache_page`)
  - Template Fragment Caching (`{% cache %}`)
  - Low-level Cache API (`cache.get()`, `cache.set()`, `cache.delete()`)
- Database Query Caching & Conditional HTTP Headers

---

## Part VIII: Testing, Maintenance & Production Deployment

### 25. Automated Testing Suite
- Django Testing Framework (`django.test.TestCase`, `TransactionTestCase`, `Client`)
- DRF Testing Utilities (`APITestCase`, `APIClient`)
- Test Database Creation, Teardown, and Isolation
- Fixtures vs Factory Boy & Faker for Test Data Generation
- Testing with `pytest-django`
- Code Coverage Analysis (`coverage.py`)

### 26. Production Deployment & DevOps
- Preparing Django for Production (`CHECK` command, `DEBUG = False`, `ALLOWED_HOSTS`)
- Application Servers (Gunicorn, uWSGI, Daphne, Uvicorn)
- Reverse Proxy Configuration (Nginx, Traefik)
- Static File Handling in Production (WhiteNoise vs Nginx vs CDN)
- Dockerization of Django Applications (Multi-stage builds, Docker Compose)
- Database Connection Pooling (PgBouncer integration)

### 27. Monitoring, Observability & Admin Customization
- Advanced Django Admin Customization (`ModelAdmin`, `list_display`, `list_filter`, `search_fields`, custom actions, inline models)
- Structured Logging Configuration (`LOGGING` dictionary, handlers, formatters, loggers)
- Exception Tracking & APM Integration (Sentry, New Relic, Datadog)
- Health Check Endpoints (`django-health-check`)
