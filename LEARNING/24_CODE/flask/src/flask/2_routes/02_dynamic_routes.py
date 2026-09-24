"""
02_dynamic_routes.py - Dynamic Routing & URL Converters

What you will learn here:
1. What dynamic routes are (using `<variable_name>`).
2. Built-in URL Converters:
   - string (default): accepts any text without slashes
   - int: accepts only positive integers (auto-returns 404 for invalid types)
   - float: accepts floating point values
   - path: accepts strings *including* slashes (great for file trees)
   - uuid: accepts standard UUID strings
3. Combining multiple dynamic parameters in a single URL.
4. Writing and registering a Custom Converter (e.g., regex / product code converter).

How to run:
    python 02_dynamic_routes.py
Then visit:
    http://127.0.0.1:5002/
"""

import uuid
from flask import Flask, jsonify
from werkzeug.routing import BaseConverter

app = Flask(__name__)


# ==============================================================================
# 1. Default String Parameter (<variable_name>)
# ==============================================================================
# By default, any variable without a converter prefix is treated as a `string`.
# Slashes '/' are NOT accepted as part of a string parameter.
@app.route("/greet/<name>")
def greet_user(name: str):
    """
    Example URL: http://127.0.0.1:5002/greet/Jayesh
    The value 'Jayesh' is passed as the argument `name`.
    """
    return f"Hello, {name}! Welcome to dynamic routing."


# ==============================================================================
# 2. Integer Converter (<int:variable_name>)
# ==============================================================================
# If the user enters a non-integer (e.g. /users/abc), Flask AUTOMATICALLY responds
# with a 404 Not Found without executing your function!
# Inside the function, `user_id` is already a Python `int`, not a string.
@app.route("/users/<int:user_id>")
def get_user_by_id(user_id: int):
    """
    Example URL: http://127.0.0.1:5002/users/42
    `type(user_id)` is <class 'int'>.
    """
    return {
        "user_id": user_id,
        "type": str(type(user_id)),
        "message": f"Successfully retrieved user profile for ID {user_id}"
    }


# ==============================================================================
# 3. Float Converter (<float:variable_name>)
# ==============================================================================
# Matches floating-point values like 19.99 or 3.14.
@app.route("/products/price/<float:max_price>")
def filter_products_by_price(max_price: float):
    """
    Example URL: http://127.0.0.1:5002/products/price/49.99
    `type(max_price)` is <class 'float'>.
    """
    return {
        "max_price": max_price,
        "message": f"Displaying products priced up to ${max_price:.2f}"
    }


# ==============================================================================
# 4. Path Converter (<path:variable_name>)
# ==============================================================================
# Unlike `<string:name>`, `<path:subpath>` captures slashes as part of the string.
# Very useful for file managers, categories hierarchy, or proxy paths.
@app.route("/files/<path:file_path>")
def view_file_path(file_path: str):
    """
    Example URL: http://127.0.0.1:5002/files/documents/2026/report.pdf
    `file_path` will be 'documents/2026/report.pdf'.
    """
    return {
        "captured_path": file_path,
        "message": f"Requesting file at path: '{file_path}'"
    }


# ==============================================================================
# 5. UUID Converter (<uuid:variable_name>)
# ==============================================================================
# Ensures the parameter is a valid UUID (Universally Unique Identifier).
# Flask converts it into a Python `uuid.UUID` object.
@app.route("/orders/<uuid:order_id>")
def get_order(order_id: uuid.UUID):
    """
    Example URL: http://127.0.0.1:5002/orders/123e4567-e89b-12d3-a456-426614174000
    `type(order_id)` is <class 'uuid.UUID'>.
    """
    return {
        "order_id": str(order_id),
        "hex": order_id.hex,
        "status": "Shipped"
    }


# ==============================================================================
# 6. Multiple Dynamic Parameters in a Single URL
# ==============================================================================
@app.route("/departments/<dept_name>/employees/<int:emp_id>")
def employee_details(dept_name: str, emp_id: int):
    """
    Example URL: http://127.0.0.1:5002/departments/engineering/employees/101
    Combines both string and integer parameters.
    """
    return {
        "department": dept_name,
        "employee_id": emp_id,
        "details": f"Employee #{emp_id} belongs to the '{dept_name}' team."
    }


# ==============================================================================
# 7. Custom URL Converter (Regex Matcher)
# ==============================================================================
# Flask allows you to create your own converters by subclassing BaseConverter.
# Here we build a RegexConverter to match custom patterns directly in the URL!
class RegexConverter(BaseConverter):
    def __init__(self, url_map, *items):
        super(RegexConverter, self).__init__(url_map)
        self.regex = items[0]  # The regex passed in the route definition


# Register the custom converter with the Flask application
app.url_map.converters["regex"] = RegexConverter


# Now use `<regex('...'):param>` in your routes:
# This route only matches SKUs formatted like 3 uppercase letters, a dash, and 3 digits: ABC-123
@app.route("/sku/<regex('[A-Z]{3}-[0-9]{3}'):sku_code>")
def product_sku(sku_code: str):
    """
    Matches: http://127.0.0.1:5002/sku/PRO-999
    Rejects with 404: http://127.0.0.1:5002/sku/invalid-1
    """
    return {
        "sku": sku_code,
        "valid": True,
        "message": f"Valid product SKU received: {sku_code}"
    }


# Home helper route listing all testable URLs
@app.route("/")
def index():
    sample_uuid = "123e4567-e89b-12d3-a456-426614174000"
    return f"""
    <h2>Flask Dynamic Routing & Converters</h2>
    <ul>
        <li><a href="/greet/Jayesh">/greet/Jayesh</a> (String parameter)</li>
        <li><a href="/users/42">/users/42</a> (Integer converter - works)</li>
        <li><a href="/users/abc">/users/abc</a> (Integer converter - auto 404!)</li>
        <li><a href="/products/price/19.99">/products/price/19.99</a> (Float converter)</li>
        <li><a href="/files/docs/python/guide.pdf">/files/docs/python/guide.pdf</a> (Path converter)</li>
        <li><a href="/orders/{sample_uuid}">/orders/{sample_uuid}</a> (UUID converter)</li>
        <li><a href="/departments/engineering/employees/101">/departments/engineering/employees/101</a> (Multiple parameters)</li>
        <li><a href="/sku/ABC-123">/sku/ABC-123</a> (Custom Regex converter)</li>
    </ul>
    """


if __name__ == "__main__":
    print("\n--- Running 02_dynamic_routes.py on port 5002 ---")
    app.run(debug=True, port=5002)
