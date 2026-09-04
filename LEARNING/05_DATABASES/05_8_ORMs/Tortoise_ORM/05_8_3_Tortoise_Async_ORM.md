# ORMs: Tortoise Async Python ORM

Django-inspired native asyncio ORM for Python, models, relationships, prefetching, and transaction management.

---

## 1. Defining Models & Relationships in Tortoise

```python
from tortoise import fields, models
from tortoise.transactions import in_transaction

class Author(models.Model):
    id = fields.IntField(pk=True)
    name = fields.CharField(max_length=100)

    class Meta:
        table = "authors"

class Book(models.Model):
    id = fields.IntField(pk=True)
    title = fields.CharField(max_length=200)
    author = fields.ForeignKeyField("models.Author", related_name="books")

    class Meta:
        table = "books"
```

---

## 2. Async Querying & Transactions

```python
async def run_queries():
    # Insert with relationship
    author = await Author.create(name="J.K. Rowling")
    await Book.create(title="Harry Potter", author=author)

    # Async Filter with Prefetch
    books = await Book.filter(title__icontains="Harry").prefetch_related("author")
    for book in books:
        print(f"{book.title} by {book.author.name}")

    # Atomic Async Transaction
    async with in_transaction() as connection:
        author = await Author.create(name="New Author", using_db=connection)
        await Book.create(title="New Book", author=author, using_db=connection)
```
