# Django: Architecture, Setup & Configuration

Understanding Django's Model-View-Template (MVT) architecture, project initialization, split settings, environment variable management, and request lifecycle.

---

## 1. Django MVT Pattern vs Traditional MVC

```
                        Request
                           │
                           ▼
                  ┌─────────────────┐
                  │   URL Resolver  │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │      View       │ <──── Business Logic
                  └────┬───────┬────┘
                       │       │
       Fetch Data      │       │  Render Response
                       ▼       ▼
              ┌───────────┐ ┌───────────────┐
              │   Model   │ │   Template    │
              │  (ORM)    │ │ (Jinja/Django)│
              └─────┬─────┘ └───────────────┘
                    │
                    ▼
              ┌───────────┐
              │ Database  │
              └───────────┘
```

---

## 2. Project Initialization & Split Settings Architecture

```bash
django-admin startproject config .
python manage.py startapp core
python manage.py startapp users
```

### Split Settings Pattern (`config/settings/`)
```
config/
├── settings/
│   ├── __init__.py
│   ├── base.py       # Shared configurations
│   ├── local.py      # Development settings
│   └── production.py # Production hardening
├── urls.py
└── wsgi.py
```

### `config/settings/base.py` Example
```python
import os
from pathlib import Path
import environ

BASE_DIR = Path(__file__).resolve().parent.parent.parent
env = environ.Env(DEBUG=(bool, False))
environ.Env.read_env(os.path.join(BASE_DIR, ".env"))

SECRET_KEY = env("SECRET_KEY")
DEBUG = env("DEBUG")
ALLOWED_HOSTS = env.list("ALLOWED_HOSTS", default=[])

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    # Third party apps
    "rest_framework",
    "corsheaders",
    # Local apps
    "core.apps.CoreConfig",
    "users.apps.UsersConfig",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"
ASGI_APPLICATION = "config.asgi.application"
```

---

## 3. Advanced URL Routing & Path Converters

```python
# users/urls.py
from django.urls import path, register_converter
from . import views

class YearConverter:
    regex = "[0-9]{4}"
    def to_python(self, value):
        return int(value)
    def to_url(self, value):
        return "%04d" % value

register_converter(YearConverter, "yyyy")

app_name = "users"

urlpatterns = [
    path("profile/<int:user_id>/", views.user_profile, name="profile"),
    path("archive/<yyyy:year>/", views.user_archive, name="archive"),
]
```
