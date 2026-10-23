
from fastapi import FastAPI

app = FastAPI(
    title="My First API",
    description="Learning FastAPI step by step",
    version="1.0.0",
)


@app.get("/")
async def home():
    return {"message": "Hello, FastAPI1!"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}

