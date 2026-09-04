# Microservices: Fallback Pattern & Graceful Degradation

Designing fallback mechanisms, stale cache serving, static defaults, and combining resilience patterns into a complete fault-tolerant stack.

---

## 1. Types of Fallback Strategies

When remote service calls fail repeatedly or time out, fallbacks ensure users receive a degraded but working experience instead of a blank error screen:

1. **Static Fallback**: Return empty/default value (e.g. empty recommendation list).
2. **Cached Fallback**: Return cached stale data from Redis/Memcached.
3. **Stubbed / Secondary Service**: Route request to a lightweight secondary service.
4. **Asynchronous Queuing**: Queue user request into background message queue for processing later when the target service recovers.

---

## 2. Complete Resilience Stack in Python

Combining Timeouts, Retries, Circuit Breakers, Bulkheads, and Fallbacks:

```python
import pybreaker
from tenacity import retry, stop_after_attempt, wait_exponential
import httpx

circuit_breaker = pybreaker.CircuitBreaker(fail_max=3, reset_timeout=20)

@circuit_breaker
@retry(stop=stop_after_attempt(2), wait=wait_exponential(multiplier=0.5))
async def _fetch_recommendations_raw(user_id: int):
    async with httpx.AsyncClient(timeout=1.5) as client:
        res = await client.get(f"https://recommendation-service/users/{user_id}")
        res.raise_for_status()
        return res.json()

async def get_user_recommendations(user_id: int, redis_client):
    try:
        data = await _fetch_recommendations_raw(user_id)
        await redis_client.set(f"rec_cache:{user_id}", data, ex=3600)  # Update fallback cache
        return {"data": data, "source": "live"}
    except Exception as e:
        # Fallback 1: Try Stale Cache
        cached_data = await redis_client.get(f"rec_cache:{user_id}")
        if cached_data:
            return {"data": cached_data, "source": "stale_cache_fallback"}
        
        # Fallback 2: Static Popular Items Default
        return {
            "data": [{"id": 1, "name": "Popular Item 1"}, {"id": 2, "name": "Popular Item 2"}],
            "source": "static_fallback"
        }
```
