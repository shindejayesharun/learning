# Django: Custom Middleware, Signals & Caching

Writing custom HTTP middleware, event handling with Signals, and multi-tier Redis/Memcached caching strategies.

---

## 1. Custom Middleware Pipeline

```python
# core/middleware.py
import time
import logging

logger = logging.getLogger(__name__)

class RequestPerformanceMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start_time = time.perf_counter()
        
        response = self.get_response(request)
        
        duration = time.perf_counter() - start_time
        response["X-Response-Time-Ms"] = str(int(duration * 1000))
        logger.info(f"Path: {request.path} | Duration: {duration:.4f}s")
        return response
```

---

## 2. Django Signals Architecture

```python
# users/signals.py
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.conf import settings
from .models import Profile

@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)

@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def save_user_profile(sender, instance, **kwargs):
    instance.profile.save()
```

---

## 3. High-Performance Redis Caching

```python
# settings.py
CACHES = {
    "default": {
        "BACKEND": "django_redis.cache.RedisCache",
        "LOCATION": "redis://127.0.0.1:6379/1",
        "OPTIONS": {
            "CLIENT_CLASS": "django_redis.client.DefaultClient",
        }
    }
}

# Low-level Caching in Views
from django.core.cache import cache
from django.shortcuts import render
from .models import Article

def popular_articles_view(request):
    articles = cache.get("popular_articles")
    if not articles:
        articles = list(Article.objects.filter(views_count__gt=1000)[:10])
        cache.set("popular_articles", articles, timeout=300)  # Cache 5 mins
    return render(request, "articles/popular.html", {"articles": articles})
```
