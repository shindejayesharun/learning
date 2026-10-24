"""Automated tests for Role-Based Access Control (RBAC) authorization tiers."""

from fastapi.testclient import TestClient
from sqlmodel import Session

from app.core.security import create_access_token
from app.models.enums import UserRole
from app.models.user import User
from tests.conftest import create_user_helper


# ---------------------------------------------------------
# PUBLIC ENDPOINT TESTS
# ---------------------------------------------------------

def test_public_endpoint_unauthenticated(client: TestClient):
    """Public endpoint should be accessible without any credentials."""
    response = client.get("/protected/public")
    assert response.status_code == 200
    assert response.json()["access"] == "granted"


def test_public_endpoint_authenticated(client: TestClient, normal_headers: dict[str, str]):
    """Public endpoint should also work fine when credentials are provided."""
    response = client.get("/protected/public", headers=normal_headers)
    assert response.status_code == 200


# ---------------------------------------------------------
# USER-LEVEL PROTECTED ENDPOINT TESTS
# ---------------------------------------------------------

def test_user_endpoint_denied_for_unauthenticated(client: TestClient):
    """User endpoint requires valid authentication."""
    response = client.get("/protected/user")
    assert response.status_code == 401


def test_user_endpoint_accessible_for_all_authenticated_roles(
    client: TestClient,
    normal_headers: dict[str, str],
    moderator_headers: dict[str, str],
    admin_headers: dict[str, str],
):
    """Normal user, moderator, and admin should all access user-level routes."""
    assert client.get("/protected/user", headers=normal_headers).status_code == 200
    assert client.get("/protected/user", headers=moderator_headers).status_code == 200
    assert client.get("/protected/user", headers=admin_headers).status_code == 200


# ---------------------------------------------------------
# MODERATOR-LEVEL PROTECTED ENDPOINT TESTS
# ---------------------------------------------------------

def test_moderator_endpoint_denied_for_unauthenticated(client: TestClient):
    """Moderator endpoint denies anonymous users."""
    response = client.get("/protected/moderator")
    assert response.status_code == 401


def test_moderator_endpoint_forbidden_for_normal_user(client: TestClient, normal_headers: dict[str, str]):
    """Normal user must be forbidden (403) from accessing moderator endpoints."""
    response = client.get("/protected/moderator", headers=normal_headers)
    assert response.status_code == 403
    assert "Forbidden" in response.json()["detail"]


def test_moderator_endpoint_allowed_for_moderator_and_admin(
    client: TestClient,
    moderator_headers: dict[str, str],
    admin_headers: dict[str, str],
):
    """Both moderators and administrators should have access to moderator routes."""
    res_mod = client.get("/protected/moderator", headers=moderator_headers)
    assert res_mod.status_code == 200
    assert res_mod.json()["access"] == "granted"

    res_admin = client.get("/protected/moderator", headers=admin_headers)
    assert res_admin.status_code == 200
    assert res_admin.json()["access"] == "granted"


# ---------------------------------------------------------
# ADMIN-LEVEL PROTECTED ENDPOINT TESTS
# ---------------------------------------------------------

def test_admin_endpoint_denied_for_unauthenticated(client: TestClient):
    """Admin endpoint denies unauthenticated requests."""
    response = client.get("/protected/admin")
    assert response.status_code == 401


def test_admin_endpoint_forbidden_for_normal_user(client: TestClient, normal_headers: dict[str, str]):
    """Normal users cannot access admin endpoints."""
    response = client.get("/protected/admin", headers=normal_headers)
    assert response.status_code == 403


def test_admin_endpoint_forbidden_for_moderator(client: TestClient, moderator_headers: dict[str, str]):
    """Moderators cannot access admin-only endpoints."""
    response = client.get("/protected/admin", headers=moderator_headers)
    assert response.status_code == 403


def test_admin_endpoint_allowed_for_admin(client: TestClient, admin_headers: dict[str, str]):
    """Admin access is successfully granted."""
    response = client.get("/protected/admin", headers=admin_headers)
    assert response.status_code == 200
    assert response.json()["access"] == "granted"


# ---------------------------------------------------------
# INACTIVE USER LOCKOUT TESTS
# ---------------------------------------------------------

def test_inactive_user_token_rejected_on_protected_endpoints(
    client: TestClient,
    session: Session,
):
    """An active token for a user that gets deactivated is immediately rejected."""
    inactive_user = create_user_helper(
        session=session,
        email="banned@test.com",
        username="banned_user",
        is_active=False,
    )
    token = create_access_token(subject=inactive_user.id)
    headers = {"Authorization": f"Bearer {token}"}

    response = client.get("/protected/user", headers=headers)
    assert response.status_code == 400
    assert "Inactive user account" in response.json()["detail"]
