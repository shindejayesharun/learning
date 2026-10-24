"""SQLModel models and Pydantic schemas for users."""

from datetime import UTC, datetime

from pydantic import EmailStr
from sqlmodel import Field, SQLModel

from app.models.enums import UserRole


class UserBase(SQLModel):
    """Shared user attributes across models."""

    email: EmailStr = Field(unique=True, index=True, max_length=255)
    username: str = Field(unique=True, index=True, min_length=3, max_length=50)
    full_name: str | None = Field(default=None, max_length=100)
    is_active: bool = Field(default=True)
    role: UserRole = Field(default=UserRole.USER)


class User(UserBase, table=True):
    """Database entity representing a user."""

    __tablename__ = "users"

    id: int | None = Field(default=None, primary_key=True)
    hashed_password: str = Field(nullable=False)
    is_superuser: bool = Field(default=False)
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(UTC),
        nullable=False,
    )
    updated_at: datetime = Field(
        default_factory=lambda: datetime.now(UTC),
        nullable=False,
    )


class UserCreate(SQLModel):
    """Schema for user registration."""

    email: EmailStr
    username: str = Field(min_length=3, max_length=50)
    password: str = Field(
        min_length=8, max_length=128, description="Minimum 8 characters"
    )
    full_name: str | None = Field(default=None, max_length=100)


class UserRead(SQLModel):
    """Public user schema returned in API responses (hashed_password is excluded)."""

    id: int
    email: EmailStr
    username: str
    full_name: str | None = None
    is_active: bool
    is_superuser: bool
    role: UserRole
    created_at: datetime


class UserUpdate(SQLModel):
    """Schema for updating own profile details."""

    email: EmailStr | None = None
    username: str | None = Field(default=None, min_length=3, max_length=50)
    full_name: str | None = Field(default=None, max_length=100)


class UserRoleUpdate(SQLModel):
    """Admin-only schema for updating user role and account status."""

    role: UserRole | None = None
    is_active: bool | None = None
    is_superuser: bool | None = None


class UserPasswordChange(SQLModel):
    """Schema for authenticated password change."""

    current_password: str = Field(min_length=1, description="Current password")
    new_password: str = Field(
        min_length=8, max_length=128, description="New password (min 8 chars)"
    )
