# Microservices: Timeout Patterns & Deadline Propagation

Client connection vs read timeouts, setting timeout budgets, and gRPC/HTTP deadline propagation across microservice chains.

---

## 1. The Danger of Infinite Timeouts

Without explicit network timeouts, a single unresponsive downstream service can freeze calling threads, filling connection pools and causing cascading system-wide outage.

---

## 2. HTTP Client Timeout Configuration (`httpx`)

```python
import httpx
from fastapi import HTTPException

# Configure Connect, Read, Write, and Pool Timeouts
timeout_config = httpx.Timeout(
    connect=1.0,   # 1 second to establish TCP connection
    read=3.0,      # 3 seconds to receive response bytes
    write=2.0,     # 2 seconds to write request bytes
    pool=5.0       # 5 seconds to acquire connection from pool
)

async def fetch_user_data(user_id: int):
    async with httpx.AsyncClient(timeout=timeout_config) as client:
        try:
            response = await client.get(f"https://user-service/users/{user_id}")
            response.raise_for_status()
            return response.json()
        except httpx.TimeoutException:
            raise HTTPException(status_code=504, detail="User service timed out")
```

---

## 3. Deadline Propagation in Service Chains

When Service A calls Service B which calls Service C, the initial **Timeout Budget** (e.g. 500ms) should be passed along HTTP headers (`X-Deadline-At: <timestamp>`) or gRPC metadata so downstream services abort early if the budget has already expired.
