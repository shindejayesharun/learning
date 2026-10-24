"""Automated tests for User Management endpoints (/users)."""

from fastapi.testclient import TestClient
from sqlmodel import Session

from app.models.enums import UserRole
from app.models.user import User
from tests.conftest import create_user_helper

# ---------------------------------------------------------
# LIST USERS (GET /users/)
# ---------------------------------------------------------


def test_list_users_allowed_for_admin_and_moderator(
    client: TestClient,
    admin_headers: dict[str, str],
    moderator_headers: dict[str, str],
):
    """Admins and moderators can view the user list."""
    res_admin = client.get("/users/", headers=admin_headers)
    assert res_admin.status_code == 200
    assert isinstance(res_admin.json(), list)

    res_mod = client.get("/users/", headers=moderator_headers)
    assert res_mod.status_code == 200
    assert isinstance(res_mod.json(), list)


def test_list_users_forbidden_for_normal_user(
    client: TestClient, normal_headers: dict[str, str]
):
    """Standard users cannot list all users."""
    response = client.get("/users/", headers=normal_headers)
    assert response.status_code == 403


def test_list_users_pagination_and_filter(
    client: TestClient,
    admin_headers: dict[str, str],
    session: Session,
):
    """Verify pagination and role filtering parameters work properly."""
    for i in range(5):
        create_user_helper(
            session=session,
            email=f"batch_{i}@test.com",
            username=f"batch_user_{i}",
            role=UserRole.USER,
        )

    # Test limit
    res_limit = client.get("/users/?limit=2", headers=admin_headers)
    assert res_limit.status_code == 200
    assert len(res_limit.json()) == 2

    # Test role filter
    res_filter = client.get("/users/?role=admin", headers=admin_headers)
    assert res_filter.status_code == 200
    for u in res_filter.json():
        assert u["role"] == "admin"


# ---------------------------------------------------------
# GET USER BY ID (GET /users/{id})
# ---------------------------------------------------------


def test_get_user_self_success(
    client: TestClient,
    normal_headers: dict[str, str],
    normal_user: User,
):
    """User can view their own details."""
    response = client.get(f"/users/{normal_user.id}", headers=normal_headers)
    assert response.status_code == 200
    assert response.json()["id"] == normal_user.id


def test_get_user_cross_user_forbidden(
    client: TestClient,
    normal_headers: dict[str, str],
    admin_user: User,
):
    """Regular user cannot view another user's profile."""
    response = client.get(f"/users/{admin_user.id}", headers=normal_headers)
    assert response.status_code == 403


def test_get_user_by_admin_or_moderator(
    client: TestClient,
    admin_headers: dict[str, str],
    moderator_headers: dict[str, str],
    normal_user: User,
):
    """Privileged users can inspect any user profile."""
    assert (
        client.get(f"/users/{normal_user.id}", headers=admin_headers).status_code == 200
    )
    assert (
        client.get(f"/users/{normal_user.id}", headers=moderator_headers).status_code
        == 200
    )


def test_get_user_not_found(client: TestClient, admin_headers: dict[str, str]):
    """Non-existent user ID returns 404."""
    response = client.get("/users/99999", headers=admin_headers)
    assert response.status_code == 404


# ---------------------------------------------------------
# UPDATE USER PROFILE (PATCH /users/{id})
# ---------------------------------------------------------


def test_update_user_self_success(
    client: TestClient,
    normal_headers: dict[str, str],
    normal_user: User,
):
    """User can update their own profile name and username."""
    payload = {"full_name": "Updated Name", "username": "updated_username"}
    response = client.patch(
        f"/users/{normal_user.id}", headers=normal_headers, json=payload
    )
    assert response.status_code == 200
    data = response.json()
    assert data["full_name"] == "Updated Name"
    assert data["username"] == "updated_username"


def test_update_user_cross_user_forbidden(
    client: TestClient,
    normal_headers: dict[str, str],
    admin_user: User,
):
    """User cannot update another user."""
    payload = {"full_name": "Hacked Name"}
    response = client.patch(
        f"/users/{admin_user.id}", headers=normal_headers, json=payload
    )
    assert response.status_code == 403


def test_update_user_duplicate_email_fails(
    client: TestClient,
    normal_headers: dict[str, str],
    normal_user: User,
    admin_user: User,
):
    """Updating email to one already registered fails with 400."""
    payload = {"email": admin_user.email}
    response = client.patch(
        f"/users/{normal_user.id}", headers=normal_headers, json=payload
    )
    assert response.status_code == 400
    assert "Email already in use" in response.json()["detail"]


# ---------------------------------------------------------
# UPDATE ROLE & STATUS (PATCH /users/{id}/role)
# ---------------------------------------------------------


def test_admin_can_promote_user_to_moderator(
    client: TestClient,
    admin_headers: dict[str, str],
    normal_user: User,
):
    """Admin can change a user's role."""
    response = client.patch(
        f"/users/{normal_user.id}/role",
        headers=admin_headers,
        json={"role": "moderator"},
    )
    assert response.status_code == 200
    assert response.json()["role"] == "moderator"


def test_non_admin_cannot_update_roles(
    client: TestClient,
    normal_headers: dict[str, str],
    moderator_headers: dict[str, str],
    normal_user: User,
):
    """Only admins can change roles."""
    assert (
        client.patch(
            f"/users/{normal_user.id}/role",
            headers=normal_headers,
            json={"role": "admin"},
        ).status_code
        == 403
    )
    assert (
        client.patch(
            f"/users/{normal_user.id}/role",
            headers=moderator_headers,
            json={"role": "admin"},
        ).status_code
        == 403
    )


def test_admin_cannot_lock_out_self(
    client: TestClient,
    admin_headers: dict[str, str],
    admin_user: User,
):
    """Admins are guarded against accidentally demoting or disabling themselves."""
    # Cannot deactivate self
    res_deact = client.patch(
        f"/users/{admin_user.id}/role",
        headers=admin_headers,
        json={"is_active": False},
    )
    assert res_deact.status_code == 400
    assert "Cannot deactivate your own" in res_deact.json()["detail"]

    # Cannot demote self
    res_demote = client.patch(
        f"/users/{admin_user.id}/role",
        headers=admin_headers,
        json={"role": "user"},
    )
    assert res_demote.status_code == 400
    assert "Cannot remove admin role" in res_demote.json()["detail"]


# ---------------------------------------------------------
# DELETE USER (DELETE /users/{id})
# ---------------------------------------------------------


def test_admin_can_delete_user(
    client: TestClient,
    admin_headers: dict[str, str],
    normal_user: User,
):
    """Admin can delete a normal user."""
    response = client.delete(f"/users/{normal_user.id}", headers=admin_headers)
    assert response.status_code == 200
    assert "deleted successfully" in response.json()["message"]

    # Verify user is gone
    get_res = client.get(f"/users/{normal_user.id}", headers=admin_headers)
    assert get_res.status_code == 404


def test_admin_cannot_delete_self(
    client: TestClient,
    admin_headers: dict[str, str],
    admin_user: User,
):
    """Admins cannot delete their own account."""
    response = client.delete(f"/users/{admin_user.id}", headers=admin_headers)
    assert response.status_code == 400
    assert "Cannot delete your own administrator account" in response.json()["detail"]


def test_non_admin_cannot_delete_users(
    client: TestClient,
    normal_headers: dict[str, str],
    moderator_headers: dict[str, str],
    normal_user: User,
):
    """Users and moderators cannot delete accounts."""
    assert (
        client.delete(f"/users/{normal_user.id}", headers=normal_headers).status_code
        == 403
    )
    assert (
        client.delete(f"/users/{normal_user.id}", headers=moderator_headers).status_code
        == 403
    )
