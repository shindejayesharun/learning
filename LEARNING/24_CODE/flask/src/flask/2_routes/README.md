# Flask Routing - Complete In-Depth Guide & Examples 🧭

Welcome to the **Flask Routing** module! This folder contains comprehensive, easy-to-understand, step-by-step examples demonstrating how routing works in Flask, ranging from foundational concepts to advanced production patterns like URL converters and Blueprints.

---

## 📂 Project Structure

| File | Topic & Concepts Covered | Port |
| :--- | :--- | :---: |
| [**app.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/app.py) | **All-in-one Master Showcase** with an interactive browser dashboard | `5000` |
| [**01_basic_routes.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/01_basic_routes.py) | `@app.route()`, HTTP methods (GET, POST), plain text, HTML & JSON responses | `5001` |
| [**02_dynamic_routes.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/02_dynamic_routes.py) | Dynamic URL variables (`<string>`, `<int>`, `<float>`, `<path>`, `<uuid>`), custom regex converter | `5002` |
| [**03_query_parameters.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/03_query_parameters.py) | `request.args`, default values, type casting, multi-values with `.getlist()`, product filtering & pagination | `5003` |
| [**04_url_building_and_redirects.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/04_url_building_and_redirects.py) | `url_for()` reverse routing, `redirect()`, `abort()`, `@app.errorhandler()`, trailing slashes & `strict_slashes` | `5004` |
| [**05_request_methods_and_crud.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/05_request_methods_and_crud.py) | HTML forms (`request.form`) vs JSON APIs (`request.get_json()`), RESTful CRUD pattern (`GET`, `POST`, `PUT`, `DELETE`) | `5005` |
| [**06_blueprints_modular_routing.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/06_blueprints_modular_routing.py) | Flask `Blueprint`, modular routes, URL prefixes (`/auth`, `/catalog`), blueprint middleware | `5006` |
| [**test_routes.py**](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/24_CODE/flask/src/flask/2_routes/test_routes.py) | Automated test suite using Flask's `test_client()` | N/A |

---

## 🚀 Quick Start

### 1. Run the Master Interactive Showcase
The easiest way to explore all routing features is through the interactive dashboard:

```bash
# From within the 2_routes directory:
python app.py
```

Then open your browser and navigate to:
👉 **[http://127.0.0.1:5000/](http://127.0.0.1:5000/)**

You will see an interactive web dashboard with links to test every route live!

### 2. Run Individual Example Files
Each script is completely self-contained on its own unique port. You can run any of them directly:

```bash
python 01_basic_routes.py               # Runs on port 5001
python 02_dynamic_routes.py             # Runs on port 5002
python 03_query_parameters.py           # Runs on port 5003
python 04_url_building_and_redirects.py # Runs on port 5004
python 05_request_methods_and_crud.py   # Runs on port 5005
python 06_blueprints_modular_routing.py # Runs on port 5006
```

### 3. Run Automated Tests
Verify all route mechanics (status codes, JSON payloads, redirects, 404 handlers):

```bash
python test_routes.py
```

---

## 🧠 Core Routing Concepts Explained

### 1. What is a Route?
A **Route** is an association between a URL pattern requested by a client (e.g. `/profile/jayesh`) and a Python function (called a **View Function**) that computes and returns the response.

```python
from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return "Hello, World!"
```

---

### 2. Path Parameters vs Query Parameters

| Feature | Path Parameter | Query Parameter |
| :--- | :--- | :--- |
| **Example URL** | `/users/42` | `/users?role=admin&page=2` |
| **Primary Purpose** | Identifies a specific unique resource | Filters, sorts, or paginates a resource collection |
| **Syntax in Flask** | `@app.route('/users/<int:user_id>')` | `@app.route('/users')` |
| **How to Access** | Passed as an argument to your view function | Extracted via `request.args.get('param')` |
| **Missing Parameter** | Triggers HTTP 404 (Not Found) | Returns `None` or configured default |

---

### 3. Built-in URL Converters Reference

You specify converters in the route string as `<converter:variable_name>`:

| Converter | Matches | Example Route | Valid URL Match | Invalid URL Match (Auto 404) |
| :--- | :--- | :--- | :--- | :--- |
| `string` *(default)* | Any text without slashes | `@app.route('/user/<string:name>')` | `/user/jayesh` | `/user/jayesh/profile` |
| `int` | Positive integers | `@app.route('/post/<int:id>')` | `/post/10` | `/post/abc` |
| `float` | Floating point numbers | `@app.route('/rate/<float:rate>')` | `/rate/3.14` | `/rate/high` |
| `path` | Like string, but accepts slashes `/` | `@app.route('/files/<path:filepath>')`| `/files/docs/2026/plan.pdf` | (Matches everything) |
| `uuid` | Formatted UUID strings | `@app.route('/order/<uuid:order_id>')` | `/order/123e4567-e89b...` | `/order/12345` |

---

### 4. Custom Converters
Flask lets you define custom converters by subclassing `werkzeug.routing.BaseConverter`:

```python
from werkzeug.routing import BaseConverter

class RegexConverter(BaseConverter):
    def __init__(self, url_map, *items):
        super().__init__(url_map)
        self.regex = items[0]

app.url_map.converters["regex"] = RegexConverter

# Match only 3 uppercase letters followed by 3 numbers (e.g. SKU-123)
@app.route("/sku/<regex('[A-Z]{3}-[0-9]{3}'):sku>")
def show_sku(sku):
    return f"SKU: {sku}"
```

---

### 5. Why You Should Always Use `url_for()`
Never hardcode URLs in your views or templates like `<a href="/profile/jayesh">`! Use `url_for('function_name', **kwargs)` instead:

```python
from flask import url_for

# 1. Reverse route by function name:
url_for('show_profile', username='Jayesh')
# Result: '/profile/Jayesh'

# 2. Unknown arguments automatically become query strings:
url_for('search_items', q='flask', page=2)
# Result: '/search?q=flask&page=2'

# 3. Create absolute URLs for emails/webhooks:
url_for('home', _external=True)
# Result: 'http://127.0.0.1:5000/'
```

---

### 6. Modular Organization with Blueprints
As applications grow, putting all routes into one file causes cluttered and unmaintainable code. **Blueprints** allow you to split routes by module (e.g. `auth`, `admin`, `api`):

```python
# In auth.py
from flask import Blueprint

auth_bp = Blueprint('auth', __name__, url_prefix='/auth')

@auth_bp.route('/login')
def login():
    return "Login Page"

# In app.py
from flask import Flask
from auth import auth_bp

app = Flask(__name__)
app.register_blueprint(auth_bp)

# Access login at: http://127.0.0.1:5000/auth/login
# Build URL with: url_for('auth.login')
```

---

## 🛠️ Testing Your Routes with `curl`

```bash
# 1. Test basic GET route
curl http://127.0.0.1:5001/api/status

# 2. Test POST request
curl -X POST http://127.0.0.1:5001/submit

# 3. Test REST API creation (POST JSON)
curl -X POST http://127.0.0.1:5005/api/tasks \
     -H "Content-Type: application/json" \
     -d '{"title": "Complete Flask Course", "completed": false}'

# 4. Test REST API update (PUT JSON)
curl -X PUT http://127.0.0.1:5005/api/tasks/1 \
     -H "Content-Type: application/json" \
     -d '{"completed": true}'

# 5. Test REST API deletion (DELETE)
curl -X DELETE http://127.0.0.1:5005/api/tasks/1
```
