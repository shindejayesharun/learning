"""Schemas for JWT access and refresh tokens."""

from pydantic import BaseModel, Field


class Token(BaseModel):
    """Token response schema for login and refresh endpoints."""

    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenAccessOnly(BaseModel):
    """Response schema when only refreshing the access token."""

    access_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    """Decoded JWT payload structure."""

    sub: str | None = None
    type: str = "access"
    exp: int | None = None
    iat: int | None = None


class RefreshTokenRequest(BaseModel):
    """Request payload to obtain a new access token."""

    refresh_token: str = Field(..., description="Valid refresh token")


class LoginJsonRequest(BaseModel):
    """Alternative JSON body login schema for SPAs and mobile apps."""

    username_or_email: str = Field(..., description="Username or email address")
    password: str = Field(..., min_length=1, description="Account password")
