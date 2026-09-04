# ORMs: SQLAlchemy 2.0 Unified API & Async Sessions

Data Mapper pattern, Unit of Work, Declarative Base, SQLAlchemy 2.0 `select()` syntax, eager loading (`selectinload`), and async engine execution.

---

## 1. Data Mapper Pattern & Unit of Work (UoW)

SQLAlchemy decouples Python objects from database rows using the **Data Mapper Pattern**. The `Session` manages object identity and tracks mutations via **Unit of Work**.

```python
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey, select
from sqlalchemy.orm import selectinload

class Base(DeclarativeBase):
    pass

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(50), unique=True)
    posts: Mapped[list["Post"]] = relationship(back_populates="author", cascade="all, delete-orphan")

class Post(Base):
    __tablename__ = "posts"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    author: Mapped[User] = relationship(back_populates="posts")
```

---

## 2. Unified 2.0 Query API & Eager Loading (`selectinload`)

```python
async def get_user_with_posts(session: AsyncSession, user_id: int):
    # 2.0 Style Unified Select with Eager Loading to prevent N+1 query errors
    stmt = (
        select(User)
        .where(User.id == user_id)
        .options(selectinload(User.posts))
    )
    result = await session.execute(stmt)
    user = result.scalar_one_or_none()
    return user
```
