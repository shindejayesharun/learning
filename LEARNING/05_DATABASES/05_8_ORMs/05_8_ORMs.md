# 05_8_ORMs - Master Book Index & Roadmap

---

## Part I: Object-Relational Mapping Theory & Patterns

### 1. Introduction to ORM Architecture
- The Object-Relational Impedance Mismatch Problem
- Active Record Pattern vs Data Mapper Pattern
- Unit of Work (UoW) Pattern & Identity Map Pattern
- Lazy Loading vs Eager Loading Strategies
- Performance Overhead vs Developer Productivity Trade-offs

---

## Part II: SQLAlchemy 2.0 (SQLAlchemy_2x)

### 2. SQLAlchemy 2.0 Core & Declarative System
- SQLAlchemy Architecture: Engine, Connection, Dialect, Core vs ORM
- Declarative Base Models (`DeclarativeBase`, `Mapped[...]`, `mapped_column()`)
- Primary Keys, Foreign Keys & Relationships (`relationship()`, `back_populates`, `cascade`)
- Column Types & Custom Types (`TypeDecorator`)

### 3. Querying, Sessions & Async Architecture
- 2.0 Style Unified Query API (`select()`, `where()`, `join()`, `group_by()`, `having()`)
- Eager Loading Strategies (`selectinload()`, `joinedload()`, `subqueryload()`, `contains_eager()`)
- Session Lifecycle & Transaction Management (`Session`, `scoped_session`, `commit()`, `rollback()`)
- Asynchronous SQLAlchemy (`create_async_engine()`, `AsyncSession`, `async_sessionmaker`)
- Schema Migrations with Alembic (Async migration scripts, autogenerate)

---

## Part III: Django ORM (Django_ORM)

### 4. Django ORM Architecture & Query Engine
- Django Active Record Architecture & `django.db.models.Model`
- QuerySet Mechanics (Lazy evaluation, Caching, Chaining)
- Filtering & Field Lookups (`filter()`, `exclude()`, `Q` Objects, `F` Expressions)
- Aggregation & Annotation (`aggregate()`, `annotate()`)
- Relationship Querying (`select_related` for ForeignKeys vs `prefetch_related` for ManyToMany/Reverse ForeignKeys)
- Model Managers & Custom QuerySet Methods (`objects.all()`, custom `Manager`)
- Database Migrations Engine (`makemigrations`, `migrate`, custom data migrations)

---

## Part IV: Tortoise ORM (Tortoise_ORM)

### 5. Async Python ORM with Tortoise
- Introduction to Tortoise ORM (Inspired by Django ORM, Native Asyncio Design)
- Model Definitions (`Model`, `fields.IntField`, `fields.CharField`, `fields.ForeignKeyField`)
- Async Query API (`await Model.filter(...)`, `await Model.create(...)`)
- Relationships, Prefetching & Joins (`prefetch_related()`)
- Transactions in Async Tortoise (`in_transaction()`)
- Schema Generation & Migrations (`aerich` Migration Tool)
