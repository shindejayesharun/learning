"""Database connection, session management, and lifespan setup."""

from collections.abc import Generator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from sqlmodel import Session, SQLModel, create_engine, select

from app.core.config import settings
from app.core.security import hash_password
from app.models.enums import UserRole
from app.models.user import User

# SQLite database engine
connect_args = {"check_same_thread": False}
engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args,
    echo=False,
)


def create_db_and_tables() -> None:
    """Create all SQLModel tables in SQLite."""
    SQLModel.metadata.create_all(engine)


def seed_initial_superuser() -> None:
    """Seed the initial administrator account if no superuser exists."""
    with Session(engine) as session:
        statement = select(User).where(
            (User.email == settings.FIRST_SUPERUSER_EMAIL)
            | (User.username == settings.FIRST_SUPERUSER_USERNAME)
            | (User.is_superuser == True)
        )
        existing_admin = session.exec(statement).first()
        if not existing_admin:
            admin_user = User(
                email=settings.FIRST_SUPERUSER_EMAIL,
                username=settings.FIRST_SUPERUSER_USERNAME,
                hashed_password=hash_password(settings.FIRST_SUPERUSER_PASSWORD),
                full_name="System Administrator",
                role=UserRole.ADMIN,
                is_active=True,
                is_superuser=True,
            )
            session.add(admin_user)
            session.commit()
            print(
                f"[AUTH SEED] Initial Superuser created: {settings.FIRST_SUPERUSER_EMAIL}"
            )


def get_session() -> Generator[Session]:
    """Dependency generator that provides a database session and ensures it closes."""
    with Session(engine) as session:
        yield session


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Modern FastAPI lifespan context manager for startup and shutdown events."""
    create_db_and_tables()
    seed_initial_superuser()
    yield
