"""Automated tests for core security, Argon2id hashing, and JWT tokens."""

from datetime import datetime, timedelta, timezone
import pytest
import jwt

from app.core.config import settings
from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)


def test_hash_password_produces_argon2id_hash():
    """Verify passwords are hashed with modern Argon2id format."""
    raw_password = "SecurePassword@2026!"
    hashed = hash_password(raw_password)

    assert hashed != raw_password
    assert hashed.startswith("$argon2id$")


def test_verify_password_success():
    """Verify correct password matches Argon2 hash."""
    raw_password = "MySecretPassphrase#456"
    hashed = hash_password(raw_password)

    assert verify_password(raw_password, hashed) is True


def test_verify_password_incorrect():
    """Verify incorrect password returns False."""
    raw_password = "MySecretPassphrase#456"
    hashed = hash_password(raw_password)

    assert verify_password("WrongPassphrase#999", hashed) is False
    assert verify_password("", hashed) is False


def test_argon2_supports_passwords_longer_than_72_bytes():
    """Argon2id handles passwords > 72 bytes without bcrypt's truncation bug."""
    long_password = "A" * 120 + "@SecurePasswordKey!"
    hashed = hash_password(long_password)

    assert verify_password(long_password, hashed) is True
    # Slightly different long password must fail
    assert verify_password(long_password[:-1] + "B", hashed) is False


def test_create_access_token_claims():
    """Verify access token payload contains required claims and type='access'."""
    subject = "42"
    token = create_access_token(
        subject=subject,
        extra_claims={"role": "admin", "username": "admin_user"},
    )

    payload = decode_token(token)
    assert payload["sub"] == "42"
    assert payload["type"] == "access"
    assert payload["role"] == "admin"
    assert payload["username"] == "admin_user"
    assert "exp" in payload
    assert "iat" in payload


def test_create_refresh_token_claims():
    """Verify refresh token payload contains subject and type='refresh'."""
    subject = "99"
    token = create_refresh_token(subject=subject)

    payload = decode_token(token)
    assert payload["sub"] == "99"
    assert payload["type"] == "refresh"
    assert "exp" in payload
    assert "iat" in payload


def test_decode_token_tampered_fails():
    """Verify tampered JWT signature is rejected."""
    token = create_access_token(subject="123")
    # Tamper with the token string
    tampered_token = token[:-5] + "XXXXX"

    with pytest.raises(jwt.PyJWTError):
        decode_token(tampered_token)


def test_decode_token_expired_fails():
    """Verify expired token raises ExpiredSignatureError."""
    # Create token already expired in the past
    past_time = datetime.now(timezone.utc) - timedelta(hours=1)
    expired_payload = {
        "sub": "123",
        "type": "access",
        "exp": past_time,
        "iat": past_time - timedelta(minutes=5),
    }
    expired_token = jwt.encode(
        expired_payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM
    )

    with pytest.raises(jwt.ExpiredSignatureError):
        decode_token(expired_token)
