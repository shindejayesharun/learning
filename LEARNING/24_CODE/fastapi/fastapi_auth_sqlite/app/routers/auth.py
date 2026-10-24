"""Authentication API routes: registration, login, refresh, profile, password change."""

from datetime import UTC, datetime
from typing import Annotated

import jwt
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import select

from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)
from app.dependencies.auth import CurrentUser
from app.dependencies.database import SessionDep
from app.models.enums import UserRole
from app.models.token import (
    LoginJsonRequest,
    RefreshTokenRequest,
    Token,
    TokenAccessOnly,
)
from app.models.user import User, UserCreate, UserPasswordChange, UserRead

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/register",
    response_model=UserRead,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user",
    description="Registers a user account with Argon2id password hashing and default 'user' role.",
)
def register(user_in: UserCreate, session: SessionDep) -> User:
    """Register a new user account."""
    # Check for existing email
    existing_email = session.exec(
        select(User).where(User.email == user_in.email)
    ).first()
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email address already exists.",
        )

    # Check for existing username
    existing_username = session.exec(
        select(User).where(User.username == user_in.username)
    ).first()
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this username already exists.",
        )

    user = User(
        email=user_in.email,
        username=user_in.username,
        hashed_password=hash_password(user_in.password),
        full_name=user_in.full_name,
        role=UserRole.USER,
        is_active=True,
        is_superuser=False,
    )
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


@router.post(
    "/login",
    response_model=Token,
    summary="Login with OAuth2 form data",
    description="Standard OAuth2 password flow endpoint compatible with Swagger UI 'Authorize' modal. Accepts username or email.",
)
def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    session: SessionDep,
) -> Token:
    """OAuth2 password login returning access and refresh JWT tokens."""
    statement = select(User).where(
        (User.username == form_data.username) | (User.email == form_data.username)
    )
    user = session.exec(statement).first()

    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user account.",
        )

    assert user.id is not None
    access_token = create_access_token(
        subject=user.id,
        extra_claims={"role": user.role.value, "username": user.username},
    )
    new_refresh_token = create_refresh_token(subject=user.id)

    return Token(
        access_token=access_token,
        refresh_token=new_refresh_token,
        token_type="bearer",
    )


@router.post(
    "/login-json",
    response_model=Token,
    summary="Login with JSON body",
    description="Alternative login endpoint for frontend applications sending application/json payloads.",
)
def login_json(payload: LoginJsonRequest, session: SessionDep) -> Token:
    """JSON body login endpoint."""
    statement = select(User).where(
        (User.username == payload.username_or_email)
        | (User.email == payload.username_or_email)
    )
    user = session.exec(statement).first()

    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user account.",
        )

    assert user.id is not None
    access_token = create_access_token(
        subject=user.id,
        extra_claims={"role": user.role.value, "username": user.username},
    )
    new_refresh_token = create_refresh_token(subject=user.id)

    return Token(
        access_token=access_token,
        refresh_token=new_refresh_token,
        token_type="bearer",
    )


@router.post(
    "/refresh",
    response_model=TokenAccessOnly,
    summary="Refresh access token",
    description="Exchange a valid refresh token for a newly signed access token.",
)
def refresh_token(payload: RefreshTokenRequest, session: SessionDep) -> TokenAccessOnly:
    """Issue a new access token using a refresh token."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired refresh token.",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        token_data = decode_token(payload.refresh_token)
        subject: str | None = token_data.get("sub")
        token_type: str | None = token_data.get("type")

        if subject is None or token_type != "refresh":
            raise credentials_exception

        user_id = int(subject)
    except jwt.ExpiredSignatureError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has expired. Please log in again.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc
    except (jwt.PyJWTError, ValueError) as exc:
        raise credentials_exception from exc

    user = session.get(User, user_id)
    if not user or not user.is_active:
        raise credentials_exception

    assert user.id is not None
    new_access_token = create_access_token(
        subject=user.id,
        extra_claims={"role": user.role.value, "username": user.username},
    )
    return TokenAccessOnly(access_token=new_access_token, token_type="bearer")


@router.get(
    "/me",
    response_model=UserRead,
    summary="Get current user profile",
    description="Returns the profile information of the currently authenticated user.",
)
def read_current_user(current_user: CurrentUser) -> User:
    """Retrieve profile of the current logged-in user."""
    return current_user


@router.post(
    "/change-password",
    summary="Change account password",
    description="Update the password of the currently authenticated user after verifying the current password.",
)
def change_password(
    payload: UserPasswordChange,
    current_user: CurrentUser,
    session: SessionDep,
) -> dict[str, str]:
    """Change current user password."""
    if not verify_password(payload.current_password, current_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password verification failed.",
        )

    current_user.hashed_password = hash_password(payload.new_password)
    current_user.updated_at = datetime.now(UTC)
    session.add(current_user)
    session.commit()

    return {"message": "Password changed successfully."}
