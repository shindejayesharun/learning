# Django: Automated Testing & Production Deployment

Testing models, views, and DRF endpoints with FactoryBoy and pytest-django, Docker containerization, WhiteNoise static files, and Gunicorn.

---

## 1. Automated Testing (`pytest-django` + `FactoryBoy`)

```python
# tests/test_articles.py
import pytest
from django.urls import reverse
from users.models import User
from articles.models import Article

@pytest.mark.django_db
def test_article_creation():
    user = User.objects.create_user(username="author", password="password")
    article = Article.objects.create(title="Test Article", content="Content", author=user)
    assert article.title == "Test Article"
    assert Article.objects.count() == 1

@pytest.mark.django_db
def test_article_list_api(client):
    url = reverse("article-list")
    response = client.get(url)
    assert response.status_code == 200
```

---

## 2. Production Static Files (`WhiteNoise`)

```python
# settings/production.py
MIDDLEWARE.insert(1, "whitenoise.middleware.WhiteNoiseMiddleware")

STATIC_ROOT = BASE_DIR / "staticfiles"
STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"
```

---

## 3. Production Dockerfile & Compose Stack

```dockerfile
FROM python:3.11-slim

WORKDIR /app
ENV PYTHONUNBUFFERED=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN python manage.py collectstatic --noinput

CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "4"]
```
