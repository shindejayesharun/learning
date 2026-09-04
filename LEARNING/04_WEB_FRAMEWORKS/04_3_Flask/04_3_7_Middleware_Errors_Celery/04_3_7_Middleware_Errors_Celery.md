# Flask: Request Hooks, Error Handling & Celery Tasks

Custom WSGI middleware, application request hooks, custom exception handlers, and Celery task processing.

---

## 1. Request Hooks (`before_request` / `after_request`)

```python
import time
from flask import Flask, request, g

app = Flask(__name__)

@app.before_request
def start_timer():
    g.start_time = time.perf_counter()

@app.after_request
def log_response_time(response):
    if hasattr(g, "start_time"):
        elapsed = time.perf_counter() - g.start_time
        response.headers["X-Response-Time"] = f"{elapsed:.4f}s"
    return response
```

---

## 2. Global Error Handling (`@app.errorhandler`)

```python
from flask import Flask, jsonify, render_template

app = Flask(__name__)

@app.errorhandler(404)
def not_found_error(error):
    if request.path.startswith("/api/"):
        return jsonify(error="Resource not found", code=404), 404
    return render_template("errors/404.html"), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify(error="Internal server error", code=500), 500
```

---

## 3. Celery Integration with Application Factory

```python
# app/celery_app.py
from celery import Celery, Task

def celery_init_app(app):
    class FlaskTask(Task):
        def __call__(self, *args, **kwargs):
            with app.app_context():
                return self.run(*args, **kwargs)

    celery_app = Celery(app.name, task_cls=FlaskTask)
    celery_app.config_from_object(app.config["CELERY"])
    celery_app.set_default()
    app.extensions["celery"] = celery_app
    return celery_app
```
