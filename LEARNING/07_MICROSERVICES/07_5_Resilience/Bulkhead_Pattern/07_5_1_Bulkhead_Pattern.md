# Microservices: Bulkhead Pattern

Isolating system resources, thread pool vs semaphore bulkheads, connection pool partitioning, and Python implementation.

---

## 1. The Bulkhead Analogy & Isolation Mechanics

```
   Without Bulkhead (Shared Pool):
   [ Slow External API ] ──► [ Exhausts ALL 100 App Threads ] ──► System Crashes!

   With Bulkhead Isolation:
   App Thread Pool
   ┌──────────────────────────────────┬──────────────────────────────────┐
   │ Fast Pool A (80 Threads)         │ Isolated Pool B (20 Threads)     │
   │ -> Normal Requests OK             │ -> Slow External API             │
   └──────────────────────────────────┴──────────────────────────────────┘
```

---

## 2. Python Async Bulkhead via Semaphores

```python
import asyncio
from fastapi import FastAPI, HTTPException, status

app = FastAPI()

# Bulkhead: Limit max concurrent requests to Payment Gateway to 10
payment_bulkhead = asyncio.Semaphore(10)

@app.post("/pay")
async def process_payment(amount: float):
    # Try acquiring bulkhead slot without waiting indefinitely
    try:
        async with asyncio.timeout(0.5):  # Max wait 500ms to enter bulkhead
            async with payment_bulkhead:
                # Execute payment API call...
                await asyncio.sleep(1.0)
                return {"status": "SUCCESS", "amount": amount}
    except (asyncio.TimeoutError, asyncio.QueueFull):
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Payment service is at capacity. Please try again shortly."
        )
```
