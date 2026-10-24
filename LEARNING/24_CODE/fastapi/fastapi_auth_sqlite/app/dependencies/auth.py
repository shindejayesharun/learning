"""Authentication and Role-Based Access Control dependencies."""

from collections.abc import Sequence
from typing import Annotated

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.core.security import decode_token
from app.dependencies.database import SessionDep
from app.models.enums import UserRole
from app.models.user import User

# OAuth2 password bearer scheme pointing to the login endpoint for Swagger UI authorization
oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="auth/login",
    description="Enter access token in format: Bearer <token>",
)


def get_current_user(
    token: Annotated[str, Depends(oauth2_scheme)],
    session: SessionDep,
) -> User:
    """Validate access token and return the authenticated user."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = decode_token(token)
        subject: str | None = payload.get("sub")
        token_type: str | None = payload.get("type")

        if subject is None or token_type != "access":
            raise credentials_exception

        user_id = int(subject)
    except jwt.ExpiredSignatureError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired. Please log in again.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc
    except (jwt.PyJWTError, ValueError) as exc:
        raise credentials_exception from exc

    user = session.get(User, user_id)
    if user is None:
        raise credentials_exception

    return user


def get_current_active_user(
    current_user: Annotated[User, Depends(get_current_user)],
) -> User:
    """Ensure the authenticated user is marked as active."""
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user account. Contact administrator.",
        )
    return current_user


class RoleChecker:
    """Role-Based Access Control (RBAC) dependency factory."""

    def __init__(self, allowed_roles: Sequence[UserRole]) -> None:
        self.allowed_roles = allowed_roles

    def __call__(
        self,
        current_user: Annotated[User, Depends(get_current_active_user)],
    ) -> User:
        # Superusers automatically bypass role checks
        if current_user.is_superuser:
            return current_user

        if current_user.role in self.allowed_roles:
            return current_user

        role_names = [role.value for role in self.allowed_roles]
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Forbidden: Action requires one of the following roles: {', '.join(role_names)}",
        )


# Handy dependency shortcuts
CurrentUser = Annotated[User, Depends(get_current_active_user)]
AdminUser = Annotated[User, Depends(RoleChecker([UserRole.ADMIN]))]
ModeratorUser = Annotated[
    User, Depends(RoleChecker([UserRole.ADMIN, UserRole.MODERATOR]))
]
