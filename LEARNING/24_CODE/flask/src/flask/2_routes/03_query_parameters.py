"""
03_query_parameters.py - Handling Query Strings (?key=value)

What you will learn here:
1. Path Parameters vs Query Parameters:
   - Path Parameter: `/users/10` (Identifies a specific resource)
   - Query Parameter: `/users?role=admin&limit=5` (Filters, sorts, or paginates)
2. How to access query parameters using `request.args`.
3. Using `request.args.get(key, default, type)` for safe parsing and type conversion.
4. Handling multiple values for the same key using `request.args.getlist()`.
5. Real-world filtering, sorting, and pagination example.

How to run:
    python 03_query_parameters.py
Then visit:
    http://127.0.0.1:5003/
"""

from flask import Flask, request, jsonify

app = Flask(__name__)

# Sample in-memory product database for demonstration
SAMPLE_PRODUCTS = [
    {"id": 1, "name": "Python Programming Book", "category": "books", "price": 29.99, "in_stock": True},
    {"id": 2, "name": "Mechanical Keyboard", "category": "electronics", "price": 89.99, "in_stock": True},
    {"id": 3, "name": "USB-C Hub", "category": "electronics", "price": 24.50, "in_stock": False},
    {"id": 4, "name": "Flask Web Development", "category": "books", "price": 34.00, "in_stock": True},
    {"id": 5, "name": "Ergonomic Mouse", "category": "electronics", "price": 49.99, "in_stock": True},
    {"id": 6, "name": "Clean Code", "category": "books", "price": 39.95, "in_stock": True},
]


# ==============================================================================
# 1. Basic Query Parameter Extraction
# ==============================================================================
# In Flask, query string values live inside `request.args`.
# `request.args` is an ImmutableMultiDict (a dictionary-like structure).
@app.route("/search")
def search():
    """
    Example URL: http://127.0.0.1:5003/search?query=flask
    If the user visits /search without ?query=, `query` will be None.
    """
    query_text = request.args.get("query")

    if not query_text:
        return {
            "error": "Missing search term! Please provide ?query=your_term in the URL.",
            "example": "/search?query=flask"
        }, 400

    return {
        "search_term": query_text,
        "message": f"Searching database for '{query_text}'..."
    }


# ==============================================================================
# 2. Defaults and Type Conversion (type=int, type=float, etc.)
# ==============================================================================
# `request.args.get()` accepts two very useful optional parameters:
#   `default`: Fallback value if parameter is not supplied.
#   `type`: Callable (int, float, bool, etc.) to convert string into a specific type.
# If conversion fails (e.g. page=abc when type=int), it safely uses the default!
@app.route("/pagination-demo")
def pagination_demo():
    """
    Example URL: http://127.0.0.1:5003/pagination-demo?page=2&limit=15
    Defaults: page=1, limit=10
    """
    page = request.args.get("page", default=1, type=int)
    limit = request.args.get("limit", default=10, type=int)

    return {
        "page": page,
        "limit": limit,
        "page_type": str(type(page)),
        "limit_type": str(type(limit)),
        "description": f"Showing {limit} items for page {page}"
    }


# ==============================================================================
# 3. Handling Multiple Values for the Same Key (getlist)
# ==============================================================================
# When users select multiple checkboxes in a form or pass multiple query parameters:
# Example URL: /tags?tag=python&tag=web&tag=flask
# Calling `request.args.get('tag')` would only return the FIRST tag ('python').
# Calling `request.args.getlist('tag')` returns a Python list of ALL tags: ['python', 'web', 'flask'].
@app.route("/tags")
def filter_by_tags():
    """
    Example URL: http://127.0.0.1:5003/tags?tag=python&tag=flask&tag=backend
    """
    tags = request.args.getlist("tag")

    return {
        "selected_tags": tags,
        "count": len(tags),
        "message": f"Filtering articles matching tags: {tags}"
    }


# ==============================================================================
# 4. Realistic Full Example: Filter, Sort & Paginate Products
# ==============================================================================
@app.route("/api/products")
def list_products():
    """
    Full filtering endpoint:
    - ?category=books
    - ?max_price=50.0
    - ?in_stock=true
    - ?sort=asc / desc
    - ?page=1 & limit=3
    """
    # 1. Extract query params
    category = request.args.get("category")
    max_price = request.args.get("max_price", type=float)
    in_stock_str = request.args.get("in_stock")
    sort_order = request.args.get("sort", default="asc")
    page = request.args.get("page", default=1, type=int)
    limit = request.args.get("limit", default=3, type=int)

    # 2. Filter products
    filtered = SAMPLE_PRODUCTS

    if category:
        filtered = [p for p in filtered if p["category"].lower() == category.lower()]

    if max_price is not None:
        filtered = [p for p in filtered if p["price"] <= max_price]

    if in_stock_str is not None:
        is_in_stock = in_stock_str.lower() in ["true", "1", "yes"]
        filtered = [p for p in filtered if p["in_stock"] == is_in_stock]

    # 3. Sort products by price
    reverse_sort = sort_order.lower() == "desc"
    filtered = sorted(filtered, key=lambda p: p["price"], reverse=reverse_sort)

    # 4. Paginate results
    total_items = len(filtered)
    start_idx = (page - 1) * limit
    end_idx = start_idx + limit
    paginated_items = filtered[start_idx:end_idx]

    return {
        "total_items": total_items,
        "page": page,
        "limit": limit,
        "total_pages": (total_items + limit - 1) // limit if total_items > 0 else 1,
        "items": paginated_items
    }


# Home helper view
@app.route("/")
def index():
    return """
    <h2>Flask Query Parameters (?key=value)</h2>
    <ul>
        <li><a href="/search?query=flask">/search?query=flask</a> (Single query parameter)</li>
        <li><a href="/search">/search</a> (Missing query parameter - returns 400 Bad Request)</li>
        <li><a href="/pagination-demo?page=3&limit=25">/pagination-demo?page=3&limit=25</a> (Type conversion to int)</li>
        <li><a href="/tags?tag=python&tag=flask&tag=api">/tags?tag=python&tag=flask&tag=api</a> (getlist multi-value)</li>
        <li><a href="/api/products?category=books">/api/products?category=books</a> (Filter by category)</li>
        <li><a href="/api/products?max_price=35.00&sort=desc">/api/products?max_price=35.00&sort=desc</a> (Price filter & sorting)</li>
        <li><a href="/api/products?page=2&limit=2">/api/products?page=2&limit=2</a> (Pagination)</li>
    </ul>
    """


if __name__ == "__main__":
    print("\n--- Running 03_query_parameters.py on port 5003 ---")
    app.run(debug=True, port=5003)
