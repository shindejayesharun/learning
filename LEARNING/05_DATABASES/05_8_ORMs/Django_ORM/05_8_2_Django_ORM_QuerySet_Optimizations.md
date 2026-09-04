# ORMs: Django Active Record ORM & QuerySet Optimizations

Active Record pattern, lazy evaluation, custom managers, `select_related` vs `prefetch_related`, and database migration mechanics.

---

## 1. Active Record Pattern & QuerySet Mechanics

Django uses the **Active Record Pattern** where each model instance corresponds to a single row and encapsulates database operations.

```python
from django.db import models

class ProductQuerySet(models.QuerySet):
    def available(self):
        return self.filter(stock__gt=0, is_active=True)

class ProductManager(models.Manager):
    def get_queryset(self):
        return ProductQuerySet(self.model, using=self._db)

    def available(self):
        return self.get_queryset().available()

class Product(models.Model):
    name = models.CharField(max_length=200)
    stock = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    objects = ProductManager()
```

---

## 2. N+1 Query Optimization

```python
# ❌ BAD: Causes N+1 queries in loop
orders = Order.objects.all()
for order in orders:
    print(order.customer.name)  # Hit DB for every single order!

# ✅ GOOD: Solves single-valued ForeignKeys with JOIN
orders = Order.objects.select_related("customer").all()

# ✅ GOOD: Solves ManyToMany / Reverse ForeignKeys with prefetch query
orders = Order.objects.prefetch_related("items").all()
```
