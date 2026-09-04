# FastAPI: Security, OAuth2 & JWT Authentication

Implementing secure user authentication using OAuth2 Password Flow, JWT tokens, password hashing with passlib/pwdlib, and RBAC permissions.

---

## 1. Password Hashing & Token Mechanics

```python
# app/core/security.py
from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

pwd_context = PasswordHash.recommended()

SECRET_KEY = "SUPER_SECRET_KEY_CHANGE_IN_PRODUCTION"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta | None = None) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
```

---

## 2. OAuth2 Password Bearer Dependency

```python
# app/api/deps.py
from typing import Annotated
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import jwt
from pydantic import BaseModel
from app.core.security import SECRET_KEY, ALGORITHM

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

class TokenPayload(BaseModel):
    sub: str | None = None

async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = TokenPayload(sub=username)
    except jwt.PyJWTError:
        raise credentials_exception
    
    # In real app, fetch user from DB here
    return {"username": token_data.sub, "is_active": True, "role": "admin"}
```

---

## 3. Login Endpoint & Token Issuance

```python
# app/api/v1/endpoints/auth.py
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from app.core.security import verify_password, create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/login")
async def login_for_access_token(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()]
):
    # Verify user against database
    dummy_user = {"username": "admin", "password_hash": "$argon2id$v=19$m=65536..."}
    
    # Simple check for demo
    if form_data.username != "admin" or form_data.password != "secret":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": form_data.username, "role": "admin"})
    return {"access_token": access_token, "token_type": "bearer"}
```

---

## 4. Protected Route & Role-Based Access Control (RBAC)

```python
@router.get("/me")
async def read_current_user(current_user: Annotated[dict, Depends(get_current_user)]):
    return current_user

def require_role(required_role: str):
    def role_checker(current_user: Annotated[dict, Depends(get_current_user)]):
        if current_user.get("role") != required_role:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions"
            )
        return current_user
    return role_checker

@router.get("/admin-only", dependencies=[Depends(require_role("admin"))])
async def admin_dashboard():
    return {"message": "Welcome to the Admin Portal"}
```
