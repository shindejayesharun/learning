# Flask: Fundamentals & Context Engine

Understanding the WSGI micro-framework model, Application Context vs Request Context, Werkzeug, and Jinja2 integration.

---

## 1. Flask Architecture & Micro-Framework Design

```
                   WSGI Request (HTTP)
                           │
                           ▼
                  ┌─────────────────┐
                  │    Werkzeug     │ <──── WSGI Utility Toolkit
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │    Flask App    │ <──── Route Resolution
                  └────────┬────────┘
                           │
             ┌─────────────┴─────────────┐
             ▼                           ▼
  ┌────────────────────┐       ┌────────────────────┐
  │ ApplicationContext │       │   RequestContext   │
  │  (current_app, g)  │       │ (request, session) │
  └────────────────────┘       └────────────────────┘
```

---

## 2. Context Engine (`current_app`, `g`, `request`, `session`)

Flask uses local proxies to expose contextual objects safely during request handling.

```python
from flask import Flask, g, request, session, current_app

app = Flask(__name__)
app.secret_key = "super_secret_key"

@app.before_request
def load_user_context():
    # Store request-specific temporary state on g
    g.user_ip = request.remote_addr
    g.app_name = current_app.name

@app.route("/profile")
def profile():
    user_id = session.get("user_id", "Guest")
    return f"User ID: {user_id} | IP: {g.user_ip} | App: {g.app_name}"
```

---

## 3. CLI Command Registration (`click`)

```python
import click
from flask import Flask

app = Flask(__name__)

@app.cli.command("init-db")
@click.option("--drop", is_flag=True, help="Drop existing tables.")
def init_db(drop):
    """Initialize database tables."""
    if drop:
        click.echo("Dropping existing database tables...")
    click.echo("Initialized database tables.")
```
