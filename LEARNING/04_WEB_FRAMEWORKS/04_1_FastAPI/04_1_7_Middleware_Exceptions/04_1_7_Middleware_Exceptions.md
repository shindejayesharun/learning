# FastAPI: Middleware Pipeline & Custom Exception Handlers

Building custom ASGI middleware, CORS configuration, centralized exception handling, and application lifespan events.

---

## 1. Custom Middleware Pipeline (`BaseHTTPMiddleware`)

```python
import time

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware

app = FastAPI()

# Add Built-in CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://myapp.com", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom Performance & Request ID Middleware
class ProcessTimeHeaderMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        start_time = time.perf_counter()
        response = await call_next(request)
        process_time = time.perf_counter() - start_time
        response.headers["X-Process-Time"] = f"{process_time:.4f} sec"
        return response

app.add_middleware(ProcessTimeHeaderMiddleware)
```

---

## 2. Centralized Exception Handling & Standardized Payloads

```python
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

app = FastAPI()

# Custom Domain Exception
class ItemNotFoundException(Exception):
    def __init__(self, item_id: int):
        self.item_id = item_id

@app.exception_handler(ItemNotFoundException)
async def item_not_found_handler(request: Request, exc: ItemNotFoundException):
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content={
            "error_code": "ITEM_NOT_FOUND",
            "message": f"Item with ID {exc.item_id} does not exist.",
            "path": str(request.url)
        },
    )

# Overriding Validation Exception Handler
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "error_code": "VALIDATION_ERROR",
            "details": exc.errors(),
            "body": exc.body
        },
    )
```

---

## 3. Modern Lifespan Events (`asynccontextmanager`)

```python
from contextlib import asynccontextmanager

from fastapi import FastAPI


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic: Initialize DB Pool, Redis Client, ML Models
    print("Startup: Connecting to Redis & Loading ML Model...")
    app.state.redis = "Connected to Redis"
    yield
    # Shutdown logic: Close connections, clean up resources
    print("Shutdown: Closing Redis connection...")
    app.state.redis = None

app = FastAPI(lifespan=lifespan)

@app.get("/state")
async def read_state(request: Request):
    return {"redis_status": request.app.state.redis}
```
