# Flask: Routing, Blueprints & Application Factory

Application Factory pattern, Blueprints modular architecture, dynamic URL converters, and environment configs.

---

## 1. Modular Architecture with Blueprints

```python
# app/auth/routes.py
from flask import Blueprint, render_template, redirect, url_for

auth_bp = Blueprint("auth", __name__, url_prefix="/auth", template_folder="templates")

@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    return render_template("auth/login.html")

@auth_bp.route("/logout")
def logout():
    return redirect(url_for("auth.login"))
```

---

## 2. Application Factory Pattern (`create_app`)

```python
# app/__init__.py
from flask import Flask
from config import Config

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Register extensions
    # db.init_app(app)

    # Register blueprints
    from app.auth.routes import auth_bp
    from app.main.routes import main_bp
    
    app.register_blueprint(auth_bp)
    app.register_blueprint(main_bp)

    return app
```

---

## 3. Dynamic Routing & Custom URL Converters

```python
from werkzeug.routing import BaseConverter
from flask import Flask

class RegexConverter(BaseConverter):
    def __init__(self, url_map, *items):
        super().__init__(url_map)
        self.regex = items[0]

app = Flask(__name__)
app.url_map.converters["regex"] = RegexConverter

@app.route("/user/<regex(r'[a-z0-9_]+'):username>")
def show_user(username):
    return f"User: {username}"
```
