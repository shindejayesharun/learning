# FastAPI Authentication & Authorization (RBAC) with SQLite & SQLModel

An industry-standard, production-grade implementation of **Authentication (AuthN)** and **Role-Based Access Control (RBAC AuthZ)** built using FastAPI, SQLModel, SQLite, PyJWT, and Argon2id password hashing.

---

## 🌟 Key Architecture & Industry-Standard Highlights

1. **Modern Password Hashing with Argon2id (`pwdlib[argon2]`)**:
   - Uses **Argon2id** (the official winner of the Password Hashing Competition) recommended by OWASP and the latest FastAPI documentation.
   - Eliminates legacy `passlib` issues and bcrypt's 72-byte password truncation limit.
   - Resistant to GPU/ASIC brute-force attacks via memory-hardness.

2. **Dual-Token JWT Security (`pyjwt[crypto]`)**:
   - **Access Token**: Short-lived (default 30 mins) for secure API requests.
   - **Refresh Token**: Long-lived (default 7 days) to exchange for a new access token without re-prompting for credentials.
   - Strict token type validation (`type="access"` vs `type="refresh"`) prevents token misuse.

3. **Role-Based Access Control (RBAC)**:
   - Built-in roles: `user`, `moderator`, and `admin`.
   - Dependency factory `RoleChecker([UserRole.ADMIN, ...])` makes endpoint protection clean and declarative.
   - Superuser bypass (`is_superuser=True`) automatically grants administrative privileges.
   - Self-service lockout protection prevents administrators from accidentally deactivating or demoting themselves.

4. **Clean Schema Separation (SQLModel & Pydantic)**:
   - `UserCreate`: Registration payload validating email format and password length (minimum 8 characters).
   - `UserRead`: Safe public schema that **never** leaks `hashed_password` or internal secrets.
   - `UserUpdate`: Self-service profile updates with uniqueness verification.
   - `UserRoleUpdate`: Admin-only schema for role assignments and status toggles.

5. **Modern FastAPI Lifespan Architecture**:
   - Uses `@asynccontextmanager lifespan(app: FastAPI)` instead of the deprecated `@app.on_event("startup")`.
   - Database tables are automatically verified and created on launch.
   - Automatically seeds an initial **Administrator account** if one does not exist.

6. **Interactive Swagger UI ("Authorize" Modal)**:
   - Fully compatible with FastAPI's OpenAPI Swagger UI `/docs`.
   - Click the green **Authorize** 🔒 button, type username `admin` and password `Admin@12345`, and all protected endpoints unlock automatically.

---

## 📂 Project Structure

```text
fastapi_auth_sqlite/
├── .env                  # Local environment configuration
├── .env.example          # Environment variables template
├── database.db           # SQLite database
├── main.py               # Application factory, lifespan, CORS & routers
├── pyproject.toml        # Dependencies and pytest configuration
├── tests/
│   ├── conftest.py       # Fixtures, in-memory SQLite isolation & test users
│   ├── test_security.py  # Argon2id hashing & PyJWT token unit tests
│   ├── test_auth_api.py  # Registration, login, refresh, profile & password tests
│   ├── test_rbac_api.py  # Role-Based Access Control tier tests
│   └── test_users_api.py # User management, role elevation & deletion tests
└── app/
    ├── core/
    │   ├── config.py     # Pydantic Settings (.env, JWT secrets, token expiries)
    │   ├── database.py   # SQLModel engine, session generator, lifespan & admin seed
    │   └── security.py   # Argon2id hashing & PyJWT token handling
    ├── dependencies/
    │   ├── database.py   # SessionDep dependency shortcut
    │   └── auth.py       # CurrentUser, AdminUser, ModeratorUser, RoleChecker
    ├── models/
    │   ├── enums.py      # UserRole enum (user, moderator, admin)
    │   ├── token.py      # Token, TokenPayload, Refresh schemas
    │   └── user.py       # SQLModel User table and Pydantic schemas
    └── routers/
        ├── auth.py       # /auth/register, /login, /login-json, /refresh, /me, /change-password
        ├── users.py      # /users (list, get, update profile, update role, delete)
        └── protected.py  # /protected (public, user, moderator, admin RBAC demonstrations)
```

---

## 🚀 Quick Start

### 1. Install Dependencies
Make sure you have `uv` installed, then run:
```bash
uv sync
```

### 2. Start the Development Server
```bash
uv run fastapi dev main.py
```
Or:
```bash
uv run uvicorn main:app --reload
```

The server will start at:
- **API Root**: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **Interactive Swagger Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **ReDoc Documentation**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

## 🔑 Default Administrator Credentials

When the application starts for the first time, an administrator account is seeded automatically:

- **Email**: `admin@example.com`
- **Username**: `admin`
- **Password**: `Admin@12345`
- **Role**: `admin` (`is_superuser=True`)

*(You can configure these in `.env`)*

---

## 🧪 Automated Testing Suite (`pytest`)

This project includes a comprehensive, 100% automated test suite with **54 tests** using `pytest` and FastAPI's `TestClient`.

### Run All 54 Tests
```bash
uv run pytest
```

### Run Tests with Verbose Output
```bash
uv run pytest -v
```

### Run Specific Test Modules
```bash
# Security & cryptography (Argon2id & JWT)
uv run pytest tests/test_security.py

# Authentication flows (registration, login, refresh, profile, password change)
uv run pytest tests/test_auth_api.py

# Role-Based Access Control (RBAC) tiers
uv run pytest tests/test_rbac_api.py

# User management & administration
uv run pytest tests/test_users_api.py
```

### 🔬 What Is Tested Automatically?
1. **Security & Cryptography (`test_security.py`)**:
   - Argon2id password hashing and validation.
   - Elimination of bcrypt's 72-byte limit (passwords > 72 characters tested).
   - JWT token payload signatures, claims (`sub`, `type`, `role`, `exp`, `iat`).
   - Rejection of tampered and expired tokens.
2. **Authentication Flow (`test_auth_api.py`)**:
   - Registration with password complexity and duplicate email/username rejection.
   - OAuth2 password form login (Swagger UI compatible) and JSON payload login.
   - Rate/brute-force defense through generic 401 error responses (no credential leaking).
   - Dual-token rotation: Refresh token issues new access token; access tokens rejected at refresh endpoint.
   - Self-service password change with old password verification.
3. **Role-Based Access Control (`test_rbac_api.py`)**:
   - Public endpoint (anonymous allowed).
   - User endpoint (any authenticated user).
   - Moderator endpoint (moderators + admins allowed, normal users return 403 Forbidden).
   - Admin endpoint (admins only, moderators and normal users return 403 Forbidden).
   - Real-time inactive user lockout across all endpoints.
4. **User Management (`test_users_api.py`)**:
   - Paginated user list with role filters (admin/moderator only).
   - Inspect profile (users can inspect self; admins/moderators can inspect any user).
   - Self-profile updates with duplicate checks.
   - Admin role promotions/demotions and account deactivations.
   - Admin self-lockout prevention (admins cannot deactivate, demote, or delete themselves).
   - Account deletion.

---

## 📑 API Endpoints Summary

### 1. Authentication (`/auth`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/auth/register` | Register new user account | No |
| `POST` | `/auth/login` | OAuth2 password flow (Swagger UI compatible) | No |
| `POST` | `/auth/login-json` | JSON payload login for SPAs & mobile apps | No |
| `POST` | `/auth/refresh` | Exchange refresh token for fresh access token | No |
| `GET` | `/auth/me` | Fetch currently logged-in user profile | Bearer Token |
| `POST` | `/auth/change-password` | Change account password | Bearer Token |

### 2. Role-Based Protected Routes (`/protected`)
| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| `GET` | `/protected/public` | Public | Open to anyone |
| `GET` | `/protected/user` | `user`, `moderator`, `admin` | Any authenticated active user |
| `GET` | `/protected/moderator` | `moderator`, `admin` | Moderator and admin access |
| `GET` | `/protected/admin` | `admin` (or superuser) | Strict admin only |

### 3. User Management (`/users`)
| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| `GET` | `/users/` | `moderator`, `admin` | List all users (paginated, filter by role) |
| `GET` | `/users/{id}` | Self or `admin`/`moderator` | View user profile |
| `PATCH` | `/users/{id}` | Self or `admin` | Update user details |
| `PATCH` | `/users/{id}/role` | `admin` only | Promote/demote role or toggle active state |
| `DELETE` | `/users/{id}` | `admin` only | Delete user account |

---

## 🛡️ Production Security Checklist

When deploying to production:
1. Generate a cryptographically secure `SECRET_KEY`:
   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(32))"
   ```
2. Set `SECRET_KEY` in your environment or production `.env` file.
3. Update `allow_origins` in `main.py` CORS middleware with your production frontend domain (avoid wildcard `*` with cookies/credentials).
4. For HTTPS environments, enforce secure cookies or HTTP-only cookie headers if storing tokens client-side.
