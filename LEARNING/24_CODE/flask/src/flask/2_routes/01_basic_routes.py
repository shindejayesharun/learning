"""
01_basic_routes.py - Core Flask Routing Concepts

What you will learn here:
1. What a "route" is in Flask.
2. How the `@app.route()` decorator maps a URL path to a Python view function.
3. Specifying HTTP methods (GET, POST, PUT, DELETE).
4. Mapping multiple URLs to the same view function.
5. Returning different data types: Plain text, HTML, and JSON.

How to run:
    python 01_basic_routes.py
Then visit:
    http://127.0.0.1:5001/
"""

from flask import Flask, jsonify

app = Flask(__name__)


# ==============================================================================
# 1. Basic Route (Default is HTTP GET)
# ==============================================================================
# The @app.route decorator tells Flask: "When a user visits the URL '/', run this function."
# If no `methods` parameter is provided, Flask defaults to ['GET'].
@app.route("/")
def home():
    """Returns a simple greeting in plain text."""
    return "Welcome to Flask Routing Basics!"


# ==============================================================================
# 2. Returning HTML Directly
# ==============================================================================
@app.route("/about")
def about():
    """
    You can return HTML directly as a string.
    Flask will automatically set the response Content-Type to 'text/html'.
    """
    return """
    <h1>About This Application</h1>
    <p>This is a beginner-friendly tutorial for understanding <strong>Flask Routes</strong>.</p>
    <a href="/">Back to Home</a>
    """


# ==============================================================================
# 3. Multiple URLs Mapped to the Same Function
# ==============================================================================
# You can stack multiple @app.route decorators on top of a single function.
# Visiting /contact OR /contact-us will trigger the exact same handler!
@app.route("/contact")
@app.route("/contact-us")
def contact():
    """Accessible via both /contact and /contact-us."""
    return "Contact us at: support@example.com"


# ==============================================================================
# 4. Returning JSON Data (APIs)
# ==============================================================================
# In modern web apps, routes often return JSON for frontends (React, Vue, mobile apps).
# In Flask 2+, you can return a Python dict directly, and Flask converts it to JSON.
# Or you can use `jsonify()` explicitly for more control.
@app.route("/api/status")
def api_status():
    """Returns an API status payload formatted as JSON."""
    return {
        "status": "healthy",
        "service": "Flask Routing Service",
        "version": "1.0.0",
        "uptime": "99.9%"
    }


# ==============================================================================
# 5. Handling Different HTTP Methods
# ==============================================================================
# HTTP Methods define the action intended by the client:
# - GET: Retrieve data (safe, idempotent)
# - POST: Submit data to create a new resource
# - PUT: Replace an existing resource completely
# - DELETE: Remove a resource
@app.route("/submit", methods=["GET", "POST"])
def handle_submit():
    """
    This endpoint accepts both GET and POST requests.
    We import and check `request.method` to decide what action to take.
    """
    from flask import request

    if request.method == "POST":
        return "Received a POST request! Data saved.", 201  # 201 = Created
    else:
        # Default GET request
        return "You sent a GET request. Send a POST request to submit data."


# ==============================================================================
# Application Runner
# ==============================================================================
if __name__ == "__main__":
    print("\n--- Running 01_basic_routes.py on port 5001 ---")
    print("Test in your browser or curl:")
    print("  1. http://127.0.0.1:5001/")
    print("  2. http://127.0.0.1:5001/about")
    print("  3. http://127.0.0.1:5001/contact")
    print("  4. http://127.0.0.1:5001/contact-us")
    print("  5. http://127.0.0.1:5001/api/status")
    print("  6. curl -X POST http://127.0.0.1:5001/submit\n")

    app.run(debug=True, port=5001)
