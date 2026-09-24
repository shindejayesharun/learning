"""
app.py - Master Flask Routing Showcase

This file brings together all routing concepts into one single runnable application:
1. Static and Dynamic Routes
2. Type Converters (string, int, float, path, uuid, custom regex)
3. Query String Handling & Pagination
4. Reverse URL Building (url_for) & Redirection
5. Error Handlers & Aborts
6. Modular Blueprints
7. An Interactive Web Dashboard to test everything right in your browser!

How to run:
    python app.py
Then open your browser at:
    http://127.0.0.1:5000/
"""

import uuid
from flask import Flask, Blueprint, request, jsonify, redirect, url_for, abort, render_template_string
from werkzeug.routing import BaseConverter

app = Flask(__name__)

# ==============================================================================
# Custom URL Converter: Regex
# ==============================================================================
class RegexConverter(BaseConverter):
    def __init__(self, url_map, *items):
        super(RegexConverter, self).__init__(url_map)
        self.regex = items[0]

app.url_map.converters["regex"] = RegexConverter


# ==============================================================================
# Blueprints: API & Admin modules
# ==============================================================================
api_bp = Blueprint("api_v1", __name__, url_prefix="/api/v1")
admin_bp = Blueprint("admin", __name__, url_prefix="/admin")

@api_bp.route("/ping")
def ping():
    return {"status": "pong", "service": "API v1"}

@api_bp.route("/users")
def list_api_users():
    return jsonify([
        {"id": 1, "name": "Jayesh Shinde", "role": "Engineer"},
        {"id": 2, "name": "Alex Mercer", "role": "Designer"}
    ])

@admin_bp.route("/dashboard")
def admin_dashboard():
    return {"panel": "Admin Control Room", "active_sessions": 4, "server": "online"}

app.register_blueprint(api_bp)
app.register_blueprint(admin_bp)


# ==============================================================================
# In-memory Demo Data
# ==============================================================================
POSTS = {
    1: {"id": 1, "title": "Understanding Flask Routing", "author": "Jayesh", "tags": ["python", "flask"]},
    2: {"id": 2, "title": "Deep Dive into Converters", "author": "Jayesh", "tags": ["web", "python"]},
    3: {"id": 3, "title": "REST APIs with Blueprints", "author": "Arun", "tags": ["flask", "api"]},
}


# ==============================================================================
# 1. Basic & Dynamic Routes
# ==============================================================================
@app.route("/hello/<name>")
def greet(name: str):
    return {"message": f"Hello, {name}!", "type": "string_param"}

@app.route("/posts/<int:post_id>")
def get_post(post_id: int):
    post = POSTS.get(post_id)
    if not post:
        abort(404, description=f"Post with ID {post_id} does not exist.")
    return jsonify(post)

@app.route("/pricing/<float:amount>")
def show_pricing(amount: float):
    return {"currency": "USD", "formatted": f"${amount:.2f}", "with_tax": round(amount * 1.18, 2)}

@app.route("/documents/<path:doc_path>")
def get_doc(doc_path: str):
    return {"requested_path": doc_path, "status": "Found"}

@app.route("/track/<uuid:tracking_id>")
def track_shipment(tracking_id: uuid.UUID):
    return {"tracking_id": str(tracking_id), "status": "In Transit", "delivery_days": 2}

@app.route("/coupons/<regex('[A-Z]{4}-[0-9]{4}'):coupon_code>")
def validate_coupon(coupon_code: str):
    return {"coupon": coupon_code, "valid": True, "discount_percentage": 25}


# ==============================================================================
# 2. Query Parameters & Filtering
# ==============================================================================
@app.route("/search")
def search():
    query = request.args.get("q", "")
    author = request.args.get("author")
    page = request.args.get("page", 1, type=int)

    results = list(POSTS.values())
    if query:
        results = [p for p in results if query.lower() in p["title"].lower()]
    if author:
        results = [p for p in results if p["author"].lower() == author.lower()]

    return {
        "query": query,
        "author_filter": author,
        "page": page,
        "count": len(results),
        "results": results
    }


# ==============================================================================
# 3. URL Building, Redirects & Error Handling
# ==============================================================================
@app.route("/go-to-post-1")
def redirect_to_first_post():
    """Demonstrates redirect combined with url_for."""
    return redirect(url_for("get_post", post_id=1))

@app.route("/generate-urls")
def generate_urls():
    """Demonstrates reverse routing."""
    return {
        "post_1_url": url_for("get_post", post_id=1),
        "post_with_query": url_for("get_post", post_id=2, highlight="true"),
        "api_ping_url": url_for("api_v1.ping"),
        "admin_dashboard_url": url_for("admin.admin_dashboard"),
        "external_home_url": url_for("index", _external=True)
    }

@app.errorhandler(404)
def handle_404(err):
    return {
        "status": 404,
        "error": "Not Found",
        "message": getattr(err, "description", "The requested resource was not found."),
        "hint": "Check the URL or return to home /"
    }, 404


# ==============================================================================
# Interactive HTML Dashboard
# ==============================================================================
DASHBOARD_HTML = """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flask Routing Master Showcase</title>
    <style>
        :root {
            --bg-color: #0f172a;
            --card-bg: #1e293b;
            --card-border: #334155;
            --text-main: #f8fafc;
            --text-muted: #94a3b8;
            --accent-cyan: #38bdf8;
            --accent-green: #4ade80;
            --accent-purple: #c084fc;
            --accent-amber: #fbbf24;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: var(--bg-color);
            color: var(--text-main);
            padding: 2rem 1rem;
            line-height: 1.6;
        }
        .container { max-width: 1000px; margin: 0 auto; }
        header { text-align: center; margin-bottom: 2.5rem; }
        h1 { font-size: 2.2rem; color: var(--accent-cyan); margin-bottom: 0.5rem; }
        p.subtitle { color: var(--text-muted); font-size: 1.1rem; }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
        }
        .card {
            background-color: var(--card-bg);
            border: 1px solid var(--card-border);
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            transition: transform 0.2s, border-color 0.2s;
        }
        .card:hover {
            transform: translateY(-2px);
            border-color: var(--accent-cyan);
        }
        .card h2 {
            font-size: 1.25rem;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .badge {
            font-size: 0.75rem;
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            text-transform: uppercase;
            font-weight: bold;
        }
        .badge-cyan { background: rgba(56, 189, 248, 0.15); color: var(--accent-cyan); }
        .badge-green { background: rgba(74, 222, 128, 0.15); color: var(--accent-green); }
        .badge-purple { background: rgba(192, 132, 252, 0.15); color: var(--accent-purple); }
        .badge-amber { background: rgba(251, 191, 36, 0.15); color: var(--accent-amber); }
        ul.links { list-style: none; }
        ul.links li { margin-bottom: 0.75rem; }
        a.route-link {
            color: var(--accent-cyan);
            text-decoration: none;
            font-family: monospace;
            font-size: 0.95rem;
            background: rgba(15, 23, 42, 0.6);
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            display: inline-block;
            transition: background 0.2s;
        }
        a.route-link:hover {
            background: rgba(56, 189, 248, 0.2);
            text-decoration: underline;
        }
        .desc { font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem; }
        footer {
            text-align: center;
            margin-top: 3rem;
            padding-top: 1.5rem;
            border-top: 1px solid var(--card-border);
            color: var(--text-muted);
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Flask Route Master Showcase</h1>
            <p class="subtitle">Click any link below to test the corresponding Flask routing feature live in your browser.</p>
        </header>

        <div class="grid">
            <!-- Card 1 -->
            <div class="card">
                <h2><span class="badge badge-cyan">Dynamic</span> Path & Type Converters</h2>
                <ul class="links">
                    <li>
                        <a class="route-link" href="/hello/Jayesh">/hello/Jayesh</a>
                        <div class="desc">Default string parameter</div>
                    </li>
                    <li>
                        <a class="route-link" href="/posts/1">/posts/1</a>
                        <div class="desc">&lt;int:post_id&gt; converter (valid post)</div>
                    </li>
                    <li>
                        <a class="route-link" href="/posts/999">/posts/999</a>
                        <div class="desc">&lt;int:post_id&gt; missing post -> triggers custom 404</div>
                    </li>
                    <li>
                        <a class="route-link" href="/pricing/49.99">/pricing/49.99</a>
                        <div class="desc">&lt;float:amount&gt; converter</div>
                    </li>
                    <li>
                        <a class="route-link" href="/documents/guides/2026/flask_routes.md">/documents/guides/2026/flask_routes.md</a>
                        <div class="desc">&lt;path:doc_path&gt; capturing slashes</div>
                    </li>
                    <li>
                        <a class="route-link" href="/track/123e4567-e89b-12d3-a456-426614174000">/track/123e4567...</a>
                        <div class="desc">&lt;uuid:tracking_id&gt; converter</div>
                    </li>
                    <li>
                        <a class="route-link" href="/coupons/SAVE-2026">/coupons/SAVE-2026</a>
                        <div class="desc">Custom Regex converter [A-Z]{4}-[0-9]{4}</div>
                    </li>
                </ul>
            </div>

            <!-- Card 2 -->
            <div class="card">
                <h2><span class="badge badge-green">Query</span> Query Parameters (?q=val)</h2>
                <ul class="links">
                    <li>
                        <a class="route-link" href="/search?q=flask">/search?q=flask</a>
                        <div class="desc">Search with query string ?q=flask</div>
                    </li>
                    <li>
                        <a class="route-link" href="/search?author=Jayesh&page=1">/search?author=Jayesh&page=1</a>
                        <div class="desc">Multiple query parameters with type casting</div>
                    </li>
                    <li>
                        <a class="route-link" href="/search">/search</a>
                        <div class="desc">Empty query parameters (returns all posts)</div>
                    </li>
                </ul>
            </div>

            <!-- Card 3 -->
            <div class="card">
                <h2><span class="badge badge-purple">Routing</span> URL Building & Redirects</h2>
                <ul class="links">
                    <li>
                        <a class="route-link" href="/generate-urls">/generate-urls</a>
                        <div class="desc">Reverse routing with url_for()</div>
                    </li>
                    <li>
                        <a class="route-link" href="/go-to-post-1">/go-to-post-1</a>
                        <div class="desc">Redirects to /posts/1 via redirect(url_for(...))</div>
                    </li>
                    <li>
                        <a class="route-link" href="/non-existent-page">/non-existent-page</a>
                        <div class="desc">Triggers app.errorhandler(404)</div>
                    </li>
                </ul>
            </div>

            <!-- Card 4 -->
            <div class="card">
                <h2><span class="badge badge-amber">Modular</span> Blueprints (api_bp & admin_bp)</h2>
                <ul class="links">
                    <li>
                        <a class="route-link" href="/api/v1/ping">/api/v1/ping</a>
                        <div class="desc">API Blueprint endpoint (prefix: /api/v1)</div>
                    </li>
                    <li>
                        <a class="route-link" href="/api/v1/users">/api/v1/users</a>
                        <div class="desc">API Blueprint users collection</div>
                    </li>
                    <li>
                        <a class="route-link" href="/admin/dashboard">/admin/dashboard</a>
                        <div class="desc">Admin Blueprint dashboard (prefix: /admin)</div>
                    </li>
                </ul>
            </div>
        </div>

        <footer>
            Built for Jayesh's Flask Learning Journey &bull; Flask Route Deep Dive
        </footer>
    </div>
</body>
</html>
"""

@app.route("/")
def index():
    return render_template_string(DASHBOARD_HTML)


if __name__ == "__main__":
    print("\n" + "="*60)
    print("  Flask Master Routing Showcase Server")
    print("  Open: http://127.0.0.1:5000/")
    print("="*60 + "\n")
    app.run(debug=True, port=5000)
