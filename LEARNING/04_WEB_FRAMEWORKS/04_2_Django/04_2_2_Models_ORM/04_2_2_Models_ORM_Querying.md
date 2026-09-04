# Django: Models, ORM & Query Optimization

Deep dive into Django models, relationship types, migrations engine, QuerySets, N+1 query optimization, and raw SQL.

---

## 1. Model Definitions & Relationship Types

```python
# models.py
from django.db import models
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser):
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to="avatars/", null=True, blank=True)

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)

    class Meta:
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name

class Article(models.Model):
    title = models.CharField(max_length=255)
    content = models.TextField()
    author = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name="articles")
    categories = models.ManyToManyField(Category, related_name="articles")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["title", "created_at"]),
        ]
```

---

## 2. Advanced QuerySets, F Expressions & Q Objects

```python
from django.db.models import Q, F, Count, Avg

# Q Objects for complex OR logic
featured_articles = Article.objects.filter(
    Q(title__icontains="python") | Q(title__icontains="django"),
    author__is_active=True
)

# F Expressions for atomic database-level field operations
Article.objects.filter(id=1).update(views_count=F("views_count") + 1)

# Aggregation & Annotation
author_stats = CustomUser.objects.annotate(
    total_articles=Count("articles"),
    avg_article_views=Avg("articles__views_count")
).filter(total_articles__gt=5)
```

---

## 3. Solving N+1 Query Bottlenecks

### `select_related()` (For Single-valued ForeignKeys / OneToOne)
Performs SQL `JOIN` in a single query.
```python
# 1 query instead of N+1 queries
articles = Article.objects.select_related("author").all()
for article in articles:
    print(article.author.username)  # No additional DB hit
```

### `prefetch_related()` (For Multi-valued ManyToMany / Reverse ForeignKeys)
Executes separate queries and joins in Python memory.
```python
# 2 queries total
articles = Article.objects.prefetch_related("categories").all()
for article in articles:
    for cat in article.categories.all():
        print(cat.name)
```
