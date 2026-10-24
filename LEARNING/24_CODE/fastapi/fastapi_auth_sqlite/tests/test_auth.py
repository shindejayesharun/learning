"""Comprehensive test suite for FastAPI Auth & RBAC."""

import os
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from fastapi.testclient import TestClient

# Ensure test runs with fresh in-memory or test database
os.environ["DATABASE_URL"] = "sqlite:///test_database.db"

from main import app
from app.core.database import create_db_and_tables, engine, seed_initial_superuser
from sqlmodel import SQLModel


def run_tests():
    # Setup fresh tables
    SQLModel.metadata.drop_all(engine)
    create_db_and_tables()
    seed_initial_superuser()

    client = TestClient(app)

    print("\n[TEST 1] Root endpoint...")
    res = client.get("/")
    assert res.status_code == 200
    assert res.json()["status"] == "online"
    print("  -> Passed!")

    print("\n[TEST 2] Public endpoint...")
    res = client.get("/protected/public")
    assert res.status_code == 200
    assert res.json()["access"] == "granted"
    print("  -> Passed!")

    print("\n[TEST 3] Admin seed login via OAuth2 form...")
    login_data = {
        "username": "admin",
        "password": "Admin@12345",
    }
    res = client.post("/auth/login", data=login_data)
    assert res.status_code == 200, res.text
    admin_tokens = res.json()
    assert "access_token" in admin_tokens
    assert "refresh_token" in admin_tokens
    admin_headers = {"Authorization": f"Bearer {admin_tokens['access_token']}"}
    print("  -> Admin logged in successfully!")

    print("\n[TEST 4] Register normal user...")
    user_payload = {
        "email": "alice@example.com",
        "username": "alice",
        "password": "Password@123",
        "full_name": "Alice Smith",
    }
    res = client.post("/auth/register", json=user_payload)
    assert res.status_code == 201, res.text
    user_data = res.json()
    assert user_data["username"] == "alice"
    assert user_data["role"] == "user"
    assert "password" not in user_data
    assert "hashed_password" not in user_data
    alice_id = user_data["id"]
    print("  -> User registered successfully (no password leakage)!")

    print("\n[TEST 5] Duplicate username/email rejection...")
    res = client.post("/auth/register", json=user_payload)
    assert res.status_code == 400
    print("  -> Duplicate registration prevented correctly!")

    print("\n[TEST 6] Login normal user via JSON body (/auth/login-json)...")
    res = client.post("/auth/login-json", json={
        "username_or_email": "alice@example.com",
        "password": "Password@123",
    })
    assert res.status_code == 200
    alice_tokens = res.json()
    alice_headers = {"Authorization": f"Bearer {alice_tokens['access_token']}"}
    print("  -> JSON login successful!")

    print("\n[TEST 7] Invalid credentials check...")
    res = client.post("/auth/login-json", json={
        "username_or_email": "alice",
        "password": "WrongPassword",
    })
    assert res.status_code == 401
    print("  -> Invalid password rejected correctly!")

    print("\n[TEST 8] Read current user profile (/auth/me)...")
    res = client.get("/auth/me", headers=alice_headers)
    assert res.status_code == 200
    assert res.json()["username"] == "alice"
    print("  -> Profile fetched correctly!")

    print("\n[TEST 9] RBAC verification: Normal user permissions...")
    # Should succeed on user endpoint
    res = client.get("/protected/user", headers=alice_headers)
    assert res.status_code == 200

    # Should FAIL on moderator endpoint (403 Forbidden)
    res = client.get("/protected/moderator", headers=alice_headers)
    assert res.status_code == 403

    # Should FAIL on admin endpoint (403 Forbidden)
    res = client.get("/protected/admin", headers=alice_headers)
    assert res.status_code == 403
    print("  -> Normal user strictly restricted from Moderator & Admin routes!")

    print("\n[TEST 10] RBAC verification: Admin permissions...")
    # Admin should succeed on all levels
    assert client.get("/protected/user", headers=admin_headers).status_code == 200
    assert client.get("/protected/moderator", headers=admin_headers).status_code == 200
    assert client.get("/protected/admin", headers=admin_headers).status_code == 200
    print("  -> Admin has full access to User, Moderator, and Admin endpoints!")

    print("\n[TEST 11] Token refresh flow...")
    res = client.post("/auth/refresh", json={"refresh_token": alice_tokens["refresh_token"]})
    assert res.status_code == 200
    new_access_token = res.json()["access_token"]
    new_alice_headers = {"Authorization": f"Bearer {new_access_token}"}
    # Verify new token works
    res = client.get("/auth/me", headers=new_alice_headers)
    assert res.status_code == 200
    print("  -> Refresh token successfully issued new access token!")

    print("\n[TEST 12] Role Elevation by Admin...")
    # Admin promotes Alice to Moderator
    res = client.patch(
        f"/users/{alice_id}/role",
        headers=admin_headers,
        json={"role": "moderator"},
    )
    assert res.status_code == 200
    assert res.json()["role"] == "moderator"

    # Alice logs in again to get updated role token
    res = client.post("/auth/login-json", json={
        "username_or_email": "alice",
        "password": "Password@123",
    })
    alice_mod_headers = {"Authorization": f"Bearer {res.json()['access_token']}"}

    # Now Alice should be able to access Moderator endpoint
    res = client.get("/protected/moderator", headers=alice_mod_headers)
    assert res.status_code == 200
    print("  -> Role elevated to Moderator, and moderator route access granted!")

    print("\n[TEST 13] Change Password flow...")
    res = client.post(
        "/auth/change-password",
        headers=alice_mod_headers,
        json={
            "current_password": "Password@123",
            "new_password": "NewSecretPassword@999",
        },
    )
    assert res.status_code == 200

    # Old password should no longer work
    res = client.post("/auth/login-json", json={
        "username_or_email": "alice",
        "password": "Password@123",
    })
    assert res.status_code == 401

    # New password should work
    res = client.post("/auth/login-json", json={
        "username_or_email": "alice",
        "password": "NewSecretPassword@999",
    })
    assert res.status_code == 200
    print("  -> Password changed and verified successfully!")

    print("\n[TEST 14] User deactivation & security lockout...")
    # Admin deactivates Alice
    res = client.patch(
        f"/users/{alice_id}/role",
        headers=admin_headers,
        json={"is_active": False},
    )
    assert res.status_code == 200

    # Login should fail with 400 Inactive
    res = client.post("/auth/login-json", json={
        "username_or_email": "alice",
        "password": "NewSecretPassword@999",
    })
    assert res.status_code == 400
    assert "Inactive" in res.json()["detail"]
    print("  -> Deactivated user prevented from logging in!")

    # Clean up test database
    SQLModel.metadata.drop_all(engine)
    engine.dispose()
    if os.path.exists("test_database.db"):
        try:
            os.remove("test_database.db")
        except OSError:
            pass

    print("\n==========================================")
    print(" ALL 14 INDUSTRY-STANDARD AUTH TESTS PASSED!")
    print("==========================================\n")


if __name__ == "__main__":
    run_tests()
