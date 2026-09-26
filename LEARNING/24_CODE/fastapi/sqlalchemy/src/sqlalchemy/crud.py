from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError

from . import models, schemas
# from passlib.context import CryptContext # pip install passlib bcrypt

# Simple password hashing for demonstration
# pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
pwd_context = None

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

# --- User CRUD ---
async def get_user_by_email(db: AsyncSession, email: str) -> models.User | None:
    result = await db.execute(select(models.User).where(models.User.email == email))
    return result.scalar_one_or_none()

async def get_user(db: AsyncSession, user_id: int) -> models.User | None:
    result = await db.execute(select(models.User).where(models.User.id == user_id))
    return result.scalar_one_or_none()

async def get_users(db: AsyncSession, skip: int = 0, limit: int = 100) -> list[models.User]:
    result = await db.execute(select(models.User).offset(skip).limit(limit))
    return result.scalars().all()

async def create_user(db: AsyncSession, user: schemas.UserCreate) -> models.User:
    hashed_password = get_password_hash(user.password)
    db_user = models.User(
        email=user.email, 
        name=user.name, 
        hashed_password=hashed_password
    )
    db.add(db_user)
    # Note: We don't commit here. The get_db dependency handles the commit.
    await db.flush() 
    await db.refresh(db_user)
    return db_user

# --- Item CRUD ---
async def create_user_item(db: AsyncSession, item: schemas.ItemCreate, user_id: int) -> models.Item:
    db_item = models.Item(**item.model_dump(), owner_id=user_id)
    db.add(db_item)
    await db.flush()
    await db.refresh(db_item)
    return db_item