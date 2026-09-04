# Flask: Testing Strategies & Production Deployment

Testing Flask applications with pytest and test client, Gunicorn production execution, Nginx reverse proxy, and Docker containerization.

---

## 1. Automated Testing with `pytest` Fixtures

```python
# tests/conftest.py
import pytest
from app import create_app
from app.extensions import db
from config import TestingConfig

@pytest.fixture
def app():
    app = create_app(TestingConfig)
    with app.app_context():
        db.create_all()
        yield app
        db.session.remove()
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()

# tests/test_auth.py
def test_login_page(client):
    response = client.get("/auth/login")
    assert response.status_code == 200
    assert b"Login" in response.data
```

---

## 2. Production WSGI Server (Gunicorn)

```bash
# Run Gunicorn with 4 worker processes
gunicorn --bind 0.0.0.0:8000 --workers 4 "app:create_app()"
```

---

## 3. Production Dockerfile

```dockerfile
FROM python:3.11-slim

WORKDIR /app
ENV PYTHONUNBUFFERED=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "4", "app:create_app()"]
```
