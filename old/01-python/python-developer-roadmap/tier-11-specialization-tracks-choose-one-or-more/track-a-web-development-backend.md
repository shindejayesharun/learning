# Track A: Web Development (Backend)

*   **11.A.1 Flask:** Microframework, routing (`@app.route`), templates (Jinja2), Blueprints, SQLAlchemy integration.
*   **11.A.2 FastAPI:** Modern async framework, Pydantic schemas, dependency injection, automatic Swagger/OpenAPI docs.
    *   **ASGI servers:** Uvicorn, Granian (free-threaded support) 
*   **11.A.3 Django:** Full-stack framework.
    *   ORM (Models, Migrations, QuerySets).
    *   Views (Function-based vs Class-based).
    *   Django REST Framework (DRF) for APIs.
    *   Admin panel customization.
    *   **Free-threaded exploration:** DjangoCon 2025 findings, ~2x ASGI throughput 
*   **11.A.4 Databases:**
    *   SQL: PostgreSQL (`psycopg2`/`psycopg3`/`asyncpg`), SQLite (built-in, `dbm.sqlite3` backend in 3.13+ )
    *   NoSQL: MongoDB (`pymongo`), Redis (caching, Celery broker).
    *   **Modern data formats:** Apache Parquet for large tabular data, DuckDB for analytics 

