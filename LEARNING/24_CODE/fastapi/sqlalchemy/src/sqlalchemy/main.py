from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from database import engine, Base, get_db
from . import crud, schemas

app = FastAPI(title="SQLAlchemy + FastAPI Masterclass")

# Create tables on startup (ONLY for development. Use Alembic in production!)
@app.lifespan("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

# --- User Endpoints ---
@app.post("/users/", response_model=schemas.UserRead, status_code=status.HTTP_201_CREATED)
async def create_user(user: schemas.UserCreate, db: AsyncSession = Depends(get_db)):
    db_user = await crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    return await crud.create_user(db=db, user=user)

@app.get("/users/", response_model=list[schemas.UserRead])
async def read_users(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    users = await crud.get_users(db, skip=skip, limit=limit)
    return users

@app.get("/users/{user_id}", response_model=schemas.UserRead)
async def read_user(user_id: int, db: AsyncSession = Depends(get_db)):
    db_user = await crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

# --- Item Endpoints ---
@app.post("/users/{user_id}/items/", response_model=schemas.ItemRead, status_code=status.HTTP_201_CREATED)
async def create_item_for_user(
    user_id: int, 
    item: schemas.ItemCreate, 
    db: AsyncSession = Depends(get_db)
):
    db_user = await crud.get_user(db, user_id=user_id)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    return await crud.create_user_item(db=db, item=item, user_id=user_id)