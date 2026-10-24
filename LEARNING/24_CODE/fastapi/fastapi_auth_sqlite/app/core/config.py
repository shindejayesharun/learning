"""Application configuration module using Pydantic Settings."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings with environment variable support."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # Project metadata
    PROJECT_NAME: str = "FastAPI Auth & RBAC"
    VERSION: str = "1.0.0"
    DESCRIPTION: str = (
        "Industry-standard authentication (JWT with Argon2id) "
        "and Role-Based Access Control (RBAC) with SQLModel & SQLite."
    )

    # Security configuration
    # Note: In production, generate with `secrets.token_urlsafe(32)` and set via .env
    SECRET_KEY: str = (
        "change-this-in-production-super-secret-jwt-key-minimum-32-chars-long"
    )
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # Database configuration
    DATABASE_URL: str = "sqlite:///database.db"

    # Default Superuser (auto-seeded on startup if not present)
    FIRST_SUPERUSER_EMAIL: str = "admin@example.com"
    FIRST_SUPERUSER_USERNAME: str = "admin"
    FIRST_SUPERUSER_PASSWORD: str = "Admin@12345"


settings = Settings()
