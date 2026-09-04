# MongoDB: Python Integration (PyMongo, Motor & Beanie ODM)

Synchronous PyMongo driver, async Motor driver, and modern Pydantic-based Beanie ODM for FastAPI.

---

## 1. PyMongo (Synchronous Driver)

```python
from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["company_db"]
users_col = db["users"]

# Insert
user_id = users_col.insert_one({"name": "Alice", "role": "developer"}).inserted_id

# Query
user = users_col.find_one({"_id": user_id})
print(user)
```

---

## 2. Async Motor Driver (For Asyncio)

```python
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def run_async_db():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client.company_db
    
    # Async Query
    async for user in db.users.find({"role": "developer"}):
        print(user["name"])

asyncio.run(run_async_db())
```

---

## 3. Beanie ODM (Pydantic-Based Async ODM for FastAPI)

```python
from beanie import Document, init_beanie
from pydantic import Field, EmailStr
from motor.motor_asyncio import AsyncIOMotorClient
import asyncio

class User(Document):
    name: str
    email: EmailStr
    age: int = Field(gt=0)

    class Settings:
        name = "users"  # Collection name

async def init():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    await init_beanie(database=client.app_db, document_models=[User])

    # Insert Document
    new_user = User(name="Bob", email="bob@example.com", age=30)
    await new_user.insert()

    # Query Document
    users = await User.find(User.age >= 18).to_list()
    print(users)
```
