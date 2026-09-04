# FastAPI: Async IO, Background Tasks & WebSockets

Mastering asynchronous execution, background task processing, WebSockets, and real-time streaming in FastAPI.

---

## 1. Async IO & Threadpool Execution

- `async def`: Runs directly on the main ASGI event loop. Use for I/O-bound operations with async libraries (`asyncpg`, `httpx`).
- `def`: Runs in Uvicorn's external threadpool via `anyio`. Use for synchronous I/O or legacy sync libraries.

```python
import asyncio
import time
from fastapi import FastAPI

app = FastAPI()

# Non-blocking async route
@app.get("/async-data")
async def get_async_data():
    await asyncio.sleep(1)  # Frees event loop
    return {"status": "async completion"}

# Blocking sync route offloaded to threadpool
@app.get("/sync-data")
def get_sync_data():
    time.sleep(1)  # Thread pool handles blocking sleep
    return {"status": "sync completion"}
```

---

## 2. In-Memory Background Tasks

Native `BackgroundTasks` executes operations *after* returning the HTTP response.

```python
from fastapi import BackgroundTasks, FastAPI

app = FastAPI()

def send_email_notification(email: str, message: str):
    # Simulated email sending
    print(f"Sending email to {email}: {message}")

@app.post("/send-notification/{email}")
async def send_notification(email: str, background_tasks: BackgroundTasks):
    background_tasks.add_task(send_email_notification, email, message="Welcome to our platform!")
    return {"message": "Notification queued successfully"}
```

---

## 3. WebSockets & Connection Management

```python
from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI()

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

@app.websocket("/ws/{client_id}")
async def websocket_endpoint(websocket: WebSocket, client_id: str):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast(f"Client #{client_id} says: {data}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        await manager.broadcast(f"Client #{client_id} left the chat")
```

---

## 4. Server-Sent Events (SSE) & Streaming Responses

```python
import asyncio
from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()

async def event_generator():
    for i in range(1, 11):
        await asyncio.sleep(1)
        yield f"data: {{'count': {i}, 'message': 'Processing stream...'}}\n\n"

@app.get("/stream-events")
async def stream_events():
    return StreamingResponse(event_generator(), media_type="text/event-stream")
```
