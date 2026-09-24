"""
06_blueprints_modular_routing.py - Organizing Routes with Flask Blueprints

What you will learn here:
1. What a Blueprint is and why large applications require them.
2. Creating blueprints for separate domain areas (e.g. 'auth' and 'catalog').
3. Setting URL prefixes (e.g. `/auth`, `/catalog`, `/api/v1`).
4. Registering blueprints with `app.register_blueprint()`.
5. Building URLs for blueprint endpoints with `url_for('blueprint_name.function_name')`.
6. Blueprint-level middleware / hooks (`@blueprint.before_request`).

How to run:
    python 06_blueprints_modular_routing.py
Then visit:
    http://127.0.0.1:5006/
"""

from flask import Flask, Blueprint, url_for, redirect, jsonify, request

app = Flask(__name__)


# ==============================================================================
# 1. Authentication Blueprint (auth_bp)
# ==============================================================================
# url_prefix='/auth' means every route defined here automatically starts with /auth/
auth_bp = Blueprint("auth", __name__, url_prefix="/auth")


@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    """URL: http://127.0.0.1:5006/auth/login"""
    if request.method == "POST":
        return jsonify({"message": "User logged in successfully!", "token": "abc-xyz-jwt-token"})
    return """
    <h2>Authentication Blueprint - Login</h2>
    <form method="POST">
        <input type="text" placeholder="Username" required><br><br>
        <input type="password" placeholder="Password" required><br><br>
        <button type="submit">Log In</button>
    </form>
    """


@auth_bp.route("/logout")
def logout():
    """URL: http://127.0.0.1:5006/auth/logout"""
    return jsonify({"message": "Logged out successfully."})


@auth_bp.route("/whoami")
def whoami():
    """URL: http://127.0.0.1:5006/auth/whoami"""
    return jsonify({"user": "Jayesh Shinde", "role": "admin"})


# ==============================================================================
# 2. Product Catalog Blueprint (catalog_bp)
# ==============================================================================
catalog_bp = Blueprint("catalog", __name__, url_prefix="/catalog")


@catalog_bp.route("/")
def list_catalog():
    """URL: http://127.0.0.1:5006/catalog/"""
    return jsonify({
        "section": "Product Catalog",
        "categories": ["Laptops", "Smartphones", "Accessories"],
        "total_categories": 3
    })


@catalog_bp.route("/items/<int:item_id>")
def catalog_item(item_id: int):
    """URL: http://127.0.0.1:5006/catalog/items/10"""
    return jsonify({
        "item_id": item_id,
        "name": f"Product Item #{item_id}",
        "stock": 15
    })


# ==============================================================================
# 3. Blueprint Middleware (`before_request`)
# ==============================================================================
# You can run functions before ANY route inside a specific blueprint runs!
@auth_bp.before_request
def log_auth_request():
    # Only executes for requests heading to /auth/*
    print(f"[AUTH LOG] Path accessed: {request.path} via {request.method}")


# ==============================================================================
# 4. Register Blueprints with the Flask App
# ==============================================================================
# This is where the app links all modules together.
app.register_blueprint(auth_bp)
app.register_blueprint(catalog_bp)


# ==============================================================================
# 5. Reverse Routing with Blueprints (`url_for`)
# ==============================================================================
# IMPORTANT: When referring to a blueprint route, prefix the function name
# with the blueprint's name: url_for('<blueprint_name>.<function_name>')
@app.route("/")
def home():
    # Building URLs using blueprint names
    login_url = url_for("auth.login")           # -> /auth/login
    logout_url = url_for("auth.logout")         # -> /auth/logout
    catalog_url = url_for("catalog.list_catalog") # -> /catalog/
    item_url = url_for("catalog.catalog_item", item_id=42)  # -> /catalog/items/42

    return f"""
    <h2>Flask Modular Blueprints</h2>
    <p>Blueprints allow clean organization of routes across different features or files.</p>
    <ul>
        <li><a href="{login_url}">{login_url}</a> (Auth Blueprint - Login)</li>
        <li><a href="{logout_url}">{logout_url}</a> (Auth Blueprint - Logout)</li>
        <li><a href="{catalog_url}">{catalog_url}</a> (Catalog Blueprint - List)</li>
        <li><a href="{item_url}">{item_url}</a> (Catalog Blueprint - Item #42)</li>
    </ul>
    """


if __name__ == "__main__":
    print("\n--- Running 06_blueprints_modular_routing.py on port 5006 ---")
    app.run(debug=True, port=5006)
