"""Pytest configuration, fixtures, and in-memory test database setup."""

from collections.abc import Generator
import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine
from sqlmodel.pool import StaticPool

from app.core.database import get_session
from app.core.security import create_access_token, hash_password
from app.models.enums import UserRole
from app.models.user import User
from main import app

# In-memory SQLite engine with StaticPool for fast, isolated, lock-free testing
test_engine = create_engine(
    "sqlite:///:memory:",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)


@pytest.fixture(autouse=True)
def setup_test_database():
    """Create a fresh database schema before each test and drop it afterwards."""
    SQLModel.metadata.create_all(test_engine)
    yield
    SQLModel.metadata.drop_all(test_engine)


@pytest.fixture
def session() -> Generator[Session, None, None]:
    """Provide a direct database session for test assertions and setup."""
    with Session(test_engine) as s:
        yield s


@pytest.fixture
def client(session: Session) -> Generator[TestClient, None, None]:
    """FastAPI TestClient with database session dependency overridden."""

    def override_get_session():
        with Session(test_engine) as s:
            yield s

    app.dependency_overrides[get_session] = override_get_session
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def create_user_helper(
    session: Session,
    email: str,
    username: str,
    password: str = "TestPassword@123",
    role: UserRole = UserRole.USER,
    is_active: bool = True,
    is_superuser: bool = False,
    full_name: str | None = None,
) -> User:
    """Helper utility to insert users directly for testing."""
    user = User(
        email=email,
        username=username,
        hashed_password=hash_password(password),
        full_name=full_name or f"{username.capitalize()} User",
        role=role,
        is_active=is_active,
        is_superuser=is_superuser,
    )
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


@pytest.fixture
def admin_user(session: Session) -> User:
    """Seed and return a superuser / admin account."""
    return create_user_helper(
        session=session,
        email="admin@test.com",
        username="admin_test",
        password="AdminPassword@123",
        role=UserRole.ADMIN,
        is_superuser=True,
        full_name="Super Administrator",
    )


@pytest.fixture
def admin_headers(admin_user: User) -> dict[str, str]:
    """Return Bearer authorization headers for admin user."""
    token = create_access_token(
        subject=admin_user.id,
        extra_claims={"role": admin_user.role.value, "username": admin_user.username},
    )
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
def moderator_user(session: Session) -> User:
    """Seed and return a moderator account."""
    return create_user_helper(
        session=session,
        email="moderator@test.com",
        username="mod_test",
        password="ModPassword@123",
        role=UserRole.MODERATOR,
        is_superuser=False,
        full_name="Community Moderator",
    )


@pytest.fixture
def moderator_headers(moderator_user: User) -> dict[str, str]:
    """Return Bearer authorization headers for moderator user."""
    token = create_access_token(
        subject=moderator_user.id,
        extra_claims={
            "role": moderator_user.role.value,
            "username": moderator_user.username,
        },
    )
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
def normal_user(session: Session) -> User:
    """Seed and return a standard user account."""
    return create_user_helper(
        session=session,
        email="user@test.com",
        username="regular_user",
        password="UserPassword@123",
        role=UserRole.USER,
        is_superuser=False,
        full_name="Regular User",
    )


@pytest.fixture
def normal_headers(normal_user: User) -> dict[str, str]:
    """Return Bearer authorization headers for normal user."""
    token = create_access_token(
        subject=normal_user.id,
        extra_claims={
            "role": normal_user.role.value,
            "username": normal_user.username,
        },
    )
    return {"Authorization": f"Bearer {token}"}
