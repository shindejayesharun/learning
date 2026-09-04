# Microservices: Rate Limiting & Throttling Algorithms

Token Bucket, Leaky Bucket, Sliding Window Log algorithms, Redis distributed rate limiting, and HTTP 429 response headers.

---

## 1. Rate Limiting Algorithms

1. **Token Bucket**: Tokens added at constant rate. Requests consume tokens. Accommodates traffic bursts up to bucket capacity.
2. **Leaky Bucket**: Requests processed at constant output rate via queue. Excess requests overflow and drop.
3. **Sliding Window Log**: Stores timestamps in Redis Sorted Set for precise window calculation.

---

## 2. Distributed Token Bucket in Python with Redis

```python
import time
from redis.asyncio import Redis

async def is_rate_limited(redis: Redis, user_id: str, limit: int = 100, window_sec: int = 60) -> bool:
    key = f"rate_limit:{user_id}"
    current_time = time.time()
    pipeline = redis.pipeline()
    
    # Remove timestamps older than window
    pipeline.zremrangebyscore(key, 0, current_time - window_sec)
    # Count remaining requests in current window
    pipeline.zcard(key)
    # Add current timestamp
    pipeline.zadd(key, {str(current_time): current_time})
    # Set TTL on key
    pipeline.expire(key, window_sec)
    
    _, request_count, _, _ = await pipeline.execute()
    
    return request_count >= limit
```
