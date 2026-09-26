from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from typing import AsyncGenerator


DATABASE_URL = "sqlite+aiosqlite:///./test.db"

async def engine(): return create_async_engine(
    DATABASE_URL,
    echo=True, 
)

async def AsyncSessionLocal() : return  async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False # Prevents lazy loading errors after commit
)

async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """
    Dependency that provides a database session for a single request.
    It ensures the session is closed after the request is completed.
    """
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()