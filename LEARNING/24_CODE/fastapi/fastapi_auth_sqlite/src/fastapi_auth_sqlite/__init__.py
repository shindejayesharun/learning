import uvicorn

from main import app

__all__ = ["app", "main"]


def main() -> None:
    """Entrypoint CLI command to start the FastAPI server."""
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
