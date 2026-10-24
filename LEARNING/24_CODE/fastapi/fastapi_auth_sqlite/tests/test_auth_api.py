"""Automated tests for Authentication API endpoints (/auth)."""

from fastapi.testclient import TestClient
from sqlmodel import Session

from app.core.security import create_access_token, create_refresh_token
from app.models.user import User
from tests.conftest import create_user_helper

# ---------------------------------------------------------
# REGISTRATION TESTS
# ---------------------------------------------------------


def test_register_user_success(client: TestClient):
    """Verify new user registration with default role and password omitted from output."""
    payload = {
        "email": "newuser@example.com",
        "username": "newuser",
        "password": "StrongPassword@123",
        "full_name": "New User",
    }
    response = client.post("/auth/register", json=payload)
    assert response.status_code == 201
    data = response.json()

    assert data["email"] == "newuser@example.com"
    assert data["username"] == "newuser"
    assert data["role"] == "user"
    assert data["is_active"] is True
    assert data["is_superuser"] is False
    assert "password" not in data
    assert "hashed_password" not in data


def test_register_duplicate_email_fails(client: TestClient, normal_user: User):
    """Verify registration fails when email is already in use."""
    payload = {
        "email": normal_user.email,  # duplicate email
        "username": "different_username",
        "password": "StrongPassword@123",
    }
    response = client.post("/auth/register", json=payload)
    assert response.status_code == 400
    assert "email address already exists" in response.json()["detail"]


def test_register_duplicate_username_fails(client: TestClient, normal_user: User):
    """Verify registration fails when username is already taken."""
    payload = {
        "email": "unique_email@example.com",
        "username": normal_user.username,  # duplicate username
        "password": "StrongPassword@123",
    }
    response = client.post("/auth/register", json=payload)
    assert response.status_code == 400
    assert "username already exists" in response.json()["detail"]


def test_register_short_password_fails(client: TestClient):
    """Verify password shorter than 8 characters triggers 422 validation error."""
    payload = {
        "email": "testshort@example.com",
        "username": "testshort",
        "password": "short",  # < 8 chars
    }
    response = client.post("/auth/register", json=payload)
    assert response.status_code == 422


def test_register_invalid_email_format_fails(client: TestClient):
    """Verify malformed email triggers validation error."""
    payload = {
        "email": "not-an-email",
        "username": "invalidemail",
        "password": "StrongPassword@123",
    }
    response = client.post("/auth/register", json=payload)
    assert response.status_code == 422


# ---------------------------------------------------------
# LOGIN TESTS (OAuth2 Form & JSON Body)
# ---------------------------------------------------------


def test_login_oauth2_form_with_username_success(client: TestClient, normal_user: User):
    """Verify OAuth2 form login with username returns access & refresh tokens."""
    form_data = {
        "username": normal_user.username,
        "password": "UserPassword@123",
    }
    response = client.post("/auth/login", data=form_data)
    assert response.status_code == 200
    data = response.json()

    assert "access_token" in data
    assert "refresh_token" in data
    assert data["token_type"] == "bearer"


def test_login_oauth2_form_with_email_success(client: TestClient, normal_user: User):
    """Verify OAuth2 form login also works seamlessly when passing email as username."""
    form_data = {
        "username": normal_user.email,
        "password": "UserPassword@123",
    }
    response = client.post("/auth/login", data=form_data)
    assert response.status_code == 200
    assert "access_token" in response.json()


def test_login_wrong_password_fails(client: TestClient, normal_user: User):
    """Verify wrong password returns 401 Unauthorized with generic error message."""
    form_data = {
        "username": normal_user.username,
        "password": "IncorrectPassword@999",
    }
    response = client.post("/auth/login", data=form_data)
    assert response.status_code == 401
    assert "Incorrect username or password" in response.json()["detail"]


def test_login_nonexistent_user_fails(client: TestClient):
    """Verify non-existent user returns 401 Unauthorized."""
    form_data = {
        "username": "ghost_user",
        "password": "Password@123",
    }
    response = client.post("/auth/login", data=form_data)
    assert response.status_code == 401
    assert "Incorrect username or password" in response.json()["detail"]


def test_login_inactive_user_fails(client: TestClient, session: Session):
    """Verify inactive / banned user account cannot log in."""
    create_user_helper(
        session=session,
        email="inactive@example.com",
        username="inactive_user",
        password="Password@123",
        is_active=False,
    )
    form_data = {
        "username": "inactive_user",
        "password": "Password@123",
    }
    response = client.post("/auth/login", data=form_data)
    assert response.status_code == 400
    assert "Inactive user account" in response.json()["detail"]


def test_login_json_endpoint_success(client: TestClient, normal_user: User):
    """Verify JSON body login works for single-page & mobile apps."""
    payload = {
        "username_or_email": normal_user.username,
        "password": "UserPassword@123",
    }
    response = client.post("/auth/login-json", json=payload)
    assert response.status_code == 200
    assert "access_token" in response.json()


# ---------------------------------------------------------
# REFRESH TOKEN TESTS
# ---------------------------------------------------------


def test_refresh_token_success(client: TestClient, normal_user: User):
    """Verify valid refresh token issues a new access token."""
    refresh_token = create_refresh_token(subject=normal_user.id)
    response = client.post("/auth/refresh", json={"refresh_token": refresh_token})

    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_refresh_token_with_access_token_rejected(
    client: TestClient, normal_user: User
):
    """Access tokens cannot be misused as refresh tokens."""
    access_token = create_access_token(subject=normal_user.id)
    response = client.post("/auth/refresh", json={"refresh_token": access_token})

    assert response.status_code == 401
    assert "Invalid or expired refresh token" in response.json()["detail"]


def test_refresh_token_malformed_fails(client: TestClient):
    """Verify corrupted refresh token returns 401."""
    response = client.post(
        "/auth/refresh", json={"refresh_token": "malformed.jwt.token"}
    )
    assert response.status_code == 401


# ---------------------------------------------------------
# CURRENT USER & PASSWORD CHANGE TESTS
# ---------------------------------------------------------


def test_get_current_user_profile_success(
    client: TestClient, normal_headers: dict[str, str], normal_user: User
):
    """Verify /auth/me returns profile of logged-in user."""
    response = client.get("/auth/me", headers=normal_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == normal_user.username
    assert data["email"] == normal_user.email


def test_get_current_user_unauthenticated_fails(client: TestClient):
    """Verify /auth/me without authorization header returns 401."""
    response = client.get("/auth/me")
    assert response.status_code == 401


def test_change_password_flow(
    client: TestClient, normal_headers: dict[str, str], normal_user: User
):
    """Verify password update invalidates old password and allows new password."""
    payload = {
        "current_password": "UserPassword@123",
        "new_password": "BrandNewPassword@456",
    }
    response = client.post(
        "/auth/change-password", headers=normal_headers, json=payload
    )
    assert response.status_code == 200
    assert response.json()["message"] == "Password changed successfully."

    # Login with old password must fail
    res_old = client.post(
        "/auth/login-json",
        json={
            "username_or_email": normal_user.username,
            "password": "UserPassword@123",
        },
    )
    assert res_old.status_code == 401

    # Login with new password must succeed
    res_new = client.post(
        "/auth/login-json",
        json={
            "username_or_email": normal_user.username,
            "password": "BrandNewPassword@456",
        },
    )
    assert res_new.status_code == 200


def test_change_password_wrong_current_password_fails(
    client: TestClient, normal_headers: dict[str, str]
):
    """Verify password change fails if current password is wrong."""
    payload = {
        "current_password": "WrongCurrentPassword",
        "new_password": "BrandNewPassword@456",
    }
    response = client.post(
        "/auth/change-password", headers=normal_headers, json=payload
    )
    assert response.status_code == 400
    assert "verification failed" in response.json()["detail"]
