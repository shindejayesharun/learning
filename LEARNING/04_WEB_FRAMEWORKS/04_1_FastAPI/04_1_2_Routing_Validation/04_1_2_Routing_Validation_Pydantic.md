# FastAPI: Routing, Validation & Pydantic v2 Deep Dive

Mastering path parameters, query parameters, form data, file uploads, and advanced Pydantic v2 data modeling.

---

## 1. Path Parameters & Path Validation

Path parameters capture dynamic URL values. FastAPI performs automatic type casting and validation.

```python
from enum import Enum
from uuid import UUID
from fastapi import FastAPI, Path

app = FastAPI()

class ModelName(str, Enum):
    alexnet = "alexnet"
    resnet = "resnet"
    lenet = "lenet"

@app.get("/items/{item_id}")
async def read_item(
    item_id: int = Path(..., title="The ID of the item", ge=1, le=1000),
    user_uuid: UUID = Path(...)
):
    return {"item_id": item_id, "user_uuid": user_uuid}

@app.get("/models/{model_name}")
async def get_model(model_name: ModelName):
    return {"model_name": model_name, "message": "Deep Learning Model"}
```

---

## 2. Query Parameters & String Validation

Query parameters are key-value pairs appended after `?` in the URL.

```python
from typing import Annotated
from fastapi import Query

@app.get("/items/")
async def read_items(
    q: Annotated[str | None, Query(min_length=3, max_length=50, pattern="^[a-zA-Z0-9_-]+$")] = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(10, le=100),
    tags: list[str] = Query(default=["python", "fastapi"])
):
    return {"q": q, "skip": skip, "limit": limit, "tags": tags}
```

---

## 3. Pydantic v2 Data Modeling & Validation

Pydantic v2 uses `pydantic-core` written in Rust for 5-20x faster validation than v1.

```python
from datetime import datetime
from pydantic import BaseModel, Field, EmailStr, field_validator, model_validator, ConfigDict

class UserBase(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=20, pattern="^[a-zA-Z0-9_]+$")
    full_name: str | None = None
    age: int = Field(..., ge=18, le=120)

class UserCreate(UserBase):
    password: str = Field(..., min_length=8)
    confirm_password: str

    @model_validator(mode="after")
    def verify_password_match(self) -> "UserCreate":
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match")
        return self

class UserResponse(UserBase):
    id: int
    created_at: datetime
    is_active: bool = True

    model_config = ConfigDict(from_attributes=True, populate_by_name=True)
```

---

## 4. Request Body, Form Data & File Uploads

```python
from fastapi import File, Form, UploadFile, status

@app.post("/users/", status_code=status.HTTP_201_CREATED)
async def create_user(user: UserCreate):
    return {"user": user.model_dump(exclude={"password", "confirm_password"})}

@app.post("/login/")
async def login(
    username: str = Form(...),
    password: str = Form(...)
):
    return {"username": username, "status": "authenticated"}

@app.post("/upload-avatar/")
async def upload_avatar(
    file: UploadFile = File(..., description="Avatar image file")
):
    contents = await file.read()
    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "size_bytes": len(contents)
    }
```
