"""FastAPI application entrypoint with lifespan, CORS, and API routers."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import lifespan
from app.routers import auth, protected, users

# Define OpenAPI tags for well-organized Swagger documentation
tags_metadata = [
    {
        "name": "Authentication",
        "description": "User registration, OAuth2 login, JWT tokens, refresh tokens, and password management.",
    },
    {
        "name": "Users Management",
        "description": "User profile retrieval, self-service updates, and administrator controls (roles, activation, deletion).",
    },
    {
        "name": "RBAC Protected Examples",
        "description": "Showcase of Role-Based Access Control endpoints (Public, User, Moderator, Admin).",
    },
]

# Initialize FastAPI application with modern lifespan handler
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description=settings.DESCRIPTION,
    openapi_tags=tags_metadata,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# Configure CORS for frontend integrations
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust with specific allowed origins for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(protected.router)


@app.get("/", tags=["Health"])
def root() -> dict[str, str]:
    """Root endpoint providing service status and quick links."""
    return {
        "status": "online",
        "title": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs": "/docs",
        "redoc": "/redoc",
        "message": "Welcome to the FastAPI Authentication & Authorization system.",
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
