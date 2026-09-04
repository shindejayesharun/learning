# FastAPI: Testing Strategies, Performance Tuning & Caching

Automated async testing using pytest and HTTPX, dependency overrides, response caching, and performance optimization.

---

## 1. Automated Async Testing (`pytest` + `httpx.AsyncClient`)

```python
# conftest.py
import pytest
from httpx import AsyncClient, ASGITransport
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from app.main import app
from app.core.database import Base, get_async_db

TEST_DATABASE_URL = "sqlite+aiosqlite:///:memory:"

engine = create_async_engine(TEST_DATABASE_URL)
TestingSessionLocal = async_sessionmaker(engine, expire_on_commit=False)

@pytest.fixture(scope="function")
async def db_session():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    async with TestingSessionLocal() as session:
        yield session
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)

@pytest.fixture(scope="function")
async def client(db_session: AsyncSession):
    async def override_get_db():
        yield db_session

    app.dependency_overrides[get_async_db] = override_get_db
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()
```

### Test Implementation (`test_users.py`)
```python
import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_health_check(client: AsyncClient):
    response = await client.get("/healthz")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "version": "1.0.0"}

@pytest.mark.asyncio
async def test_create_user(client: AsyncClient):
    payload = {"email": "test@example.com", "username": "testuser", "password": "password123", "confirm_password": "password123", "age": 25}
    response = await client.post("/api/v1/users/", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "test@example.com"
```

---

## 2. Response Caching with Redis (`fastapi-cache2`)

```python
from fastapi import FastAPI
from fastapi_cache import FastAPICache
from fastapi_cache.backends.redis import RedisBackend
from fastapi_cache.decorator import cache
from redis import asyncio as aioredis

app = FastAPI()

@app.on_event("startup")
async def startup():
    redis = aioredis.from_url("redis://localhost", encoding="utf8", decode_responses=True)
    FastAPICache.init(RedisBackend(redis), prefix="fastapi-cache")

@app.get("/expensive-computation")
@cache(expire=60)  # Cache response for 60 seconds
async def expensive_computation():
    # Heavy database query or processing
    return {"result": 42, "computed_at": "cached_timestamp"}
```

---

## 3. High-Performance JSON Serializers (`ORJSONResponse`)

```python
from fastapi import FastAPI
from fastapi.responses import ORJSONResponse

# High speed Rust-based JSON serializer
app = FastAPI(default_response_class=ORJSONResponse)

@app.get("/large-dataset")
async def get_large_dataset():
    data = [{"id": i, "name": f"item_{i}"} for i in range(100000)]
    return data
```
