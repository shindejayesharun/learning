# Microservices: Retry Patterns, Exponential Backoff & Jitter

When to retry vs fail fast, exponential backoff formula, preventing Thundering Herd with Random Jitter, and Python `tenacity` library.

---

## 1. Why Random Jitter is Critical

Retrying at fixed intervals causes thousands of failed clients to retry at the exact same moment, hammering downstream servers in waves (**Thundering Herd Effect**).

$$t_{\text{sleep}} = \min\left(t_{\text{max}}, t_{\text{base}} \times 2^{\text{attempt}}\right) + \text{random\_jitter}$$

---

## 2. Python Retry Implementation with `tenacity`

```python
import httpx
from tenacity import retry, stop_after_attempt, wait_random_exponential, retry_if_exception_type

# Retry up to 3 times with Full Exponential Backoff + Random Jitter
@retry(
    stop=stop_after_attempt(3),
    wait=wait_random_exponential(multiplier=1, max=10),  # Random Jitter between 1s and 10s
    retry=retry_if_exception_type((httpx.TimeoutException, httpx.HTTPStatusError)),
    reraise=True
)
async def call_flaky_service(url: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(url, timeout=2.0)
        # Only retry on 5xx Server Errors; 4xx Client Errors should fail immediately
        if response.status_code >= 500:
            response.raise_for_status()
        return response.json()
```
