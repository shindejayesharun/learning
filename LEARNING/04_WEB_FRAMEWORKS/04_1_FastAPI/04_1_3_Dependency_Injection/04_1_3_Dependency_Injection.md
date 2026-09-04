# FastAPI: Dependency Injection Engine

A comprehensive guide to FastAPI's Dependency Injection (DI) system, class-based dependencies, yield cleanup, and APIRouter modularization.

---

## 1. Core Dependency Injection Mechanics (`Depends`)

FastAPI's dependency injection system manages code reuse, database sessions, authentication, and security context automatically.

```python
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, status

app = FastAPI()

async def common_parameters(q: str | None = None, skip: int = 0, limit: int = 100):
    return {"q": q, "skip": skip, "limit": limit}

CommonsDep = Annotated[dict, Depends(common_parameters)]

@app.get("/items/")
async def read_items(commons: CommonsDep):
    return commons

@app.get("/users/")
async def read_users(commons: CommonsDep):
    return commons
```

---

## 2. Callable Classes & Sub-Dependencies

Dependencies can be callable classes, allowing parameterization and shared configuration.

```python
class PageParams:
    def __init__(self, max_limit: int = 100):
        self.max_limit = max_limit

    def __call__(self, skip: int = 0, limit: int = 10):
        return {"skip": skip, "limit": min(limit, self.max_limit)}

page_checker = PageParams(max_limit=50)

@app.get("/products/")
async def get_products(pagination: Annotated[dict, Depends(page_checker)]):
    return pagination
```

---

## 3. Context Managers & Cleanup Dependencies (`yield`)

Dependencies using `yield` perform setup execution before the route handler, and cleanup execution after the response is sent.

```python
from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker

engine = create_async_engine("postgresql+asyncpg://user:pass@localhost/dbname")
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)

async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
```

---

## 4. Modular APIRouter Setup

```python
# app/api/v1/endpoints/users.py
from fastapi import APIRouter, Depends

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/")
async def list_users(db: AsyncSession = Depends(get_db)):
    return [{"username": "alice"}, {"username": "bob"}]

# app/api/v1/api.py
from fastapi import APIRouter
from app.api.v1.endpoints import users

api_router = APIRouter()
api_router.include_router(users.router)

# app/main.py
app.include_router(api_router, prefix="/api/v1")
```
