# Redis: Python Integration (`redis-py`, FastAPI & Django)

Using `redis-py` async client, pipelines for batch execution, FastAPI response caching, and Django Redis cache backend.

---

## 1. `redis-py` Async Pipelines

```python
import asyncio
from redis.asyncio import Redis

async def batch_redis_operations():
    client = Redis.from_url("redis://localhost:6379/0", decode_responses=True)
    
    # Pipelines execute multiple commands in a single network round-trip
    async with client.pipeline(transaction=True) as pipe:
        pipe.set("user:1:name", "Alice")
        pipe.set("user:1:email", "alice@example.com")
        pipe.incr("user:1:visits")
        results = await pipe.execute()
        
    print(results)  # [True, True, 1]
    await client.aclose()

asyncio.run(batch_redis_operations())
```

---

## 2. FastAPI Redis Session & Cache Integration

```python
from fastapi import FastAPI, Depends
from redis.asyncio import Redis, ConnectionPool

app = FastAPI()
pool = ConnectionPool.from_url("redis://localhost:6379/0")

async def get_redis() -> Redis:
    return Redis(connection_pool=pool, decode_responses=True)

@app.get("/items/{item_id}")
async def get_item(item_id: str, redis: Redis = Depends(get_redis)):
    cached_val = await redis.get(f"item:{item_id}")
    if cached_val:
        return {"item_id": item_id, "data": cached_val, "source": "redis"}
    
    # Compute value
    data = f"computed_data_{item_id}"
    await redis.set(f"item:{item_id}", data, ex=60)
    return {"item_id": item_id, "data": data, "source": "database"}
```
