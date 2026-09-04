# Django: Authentication & Built-In Security Framework

Custom user models, permissions, CSRF mitigation, XSS, SQL injection protection, and production security headers.

---

## 1. Custom User Model (`AbstractUser`)

Always configure a custom user model at project start.

```python
# users/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    email = models.EmailField(unique=True)
    is_verified = models.BooleanField(default=False)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

# settings.py
AUTH_USER_MODEL = "users.User"
```

---

## 2. Django Security Hardening Settings

```python
# settings/production.py

# 1. SSL/TLS Settings
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000  # 1 Year
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True

# 2. HTTP Security Headers
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = "DENY"

# 3. CSRF Protection
CSRF_TRUSTED_ORIGINS = ["https://myapp.com", "https://api.myapp.com"]
```

---

## 3. Custom Permission Backend

```python
# core/permissions.py
from django.contrib.auth.backends import BaseBackend
from users.models import User

class EnterprisePermissionBackend(BaseBackend):
    def has_perm(self, user_obj, perm, obj=None):
        if not user_obj.is_active:
            return False
        if user_obj.is_superuser:
            return True
        if perm == "articles.publish_article" and user_obj.is_verified:
            return True
        return False
```
