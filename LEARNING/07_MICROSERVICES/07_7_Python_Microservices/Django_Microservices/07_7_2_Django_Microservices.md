# Python Microservices: Django Microservices & Stripped Configuration

When to use Django for microservices, stripping unused monolithic middleware, isolated database settings, and event-driven Django.

---

## 1. Lightweight Django Microservice Settings (`settings.py`)

To make Django perform efficiently as a microservice, disable unneeded monolithic features (Session, Admin, Form rendering if API-only):

```python
# Minimal Installed Apps for API Microservice
INSTALLED_APPS = [
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "rest_framework",
    "orders.apps.OrdersConfig",
]

# Minimal Lightweight Middleware Pipeline
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.middleware.common.CommonMiddleware",
]

# Database isolation: Connect ONLY to Order DB
DATABASES = {
    "default": env.db("ORDER_DATABASE_URL")
}
```

---

## 2. Event-Driven Celery Integration in Django Microservices

```python
# orders/tasks.py
from celery import shared_task
import httpx

@shared_task(bind=True, max_retries=3)
def notify_payment_service(self, order_id: int, amount: float):
    try:
        res = httpx.post("http://payment-service/api/pay", json={"order_id": order_id, "amount": amount}, timeout=3.0)
        res.raise_for_status()
    except Exception as exc:
        raise self.retry(exc=exc, countdown=2 ** self.request.retries)
```
