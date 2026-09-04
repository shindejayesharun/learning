# Flask: RESTful APIs, JWT & Async Views

Building REST APIs with Marshmallow serialization, Flask-JWT-Extended authentication, and Flask 2.0+ async routes.

---

## 1. Marshmallow Serialization & Schemas

```python
from marshmallow import Schema, fields, validate

class UserSchema(Schema):
    id = fields.Int(dump_only=True)
    username = fields.Str(required=True, validate=validate.Length(min=3))
    email = fields.Email(required=True)
    created_at = fields.DateTime(dump_only=True)

user_schema = UserSchema()
users_schema = UserSchema(many=True)
```

---

## 2. API Endpoints & Flask-JWT-Extended

```python
from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

api_bp = Blueprint("api", __name__, url_prefix="/api/v1")

@api_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    if data.get("username") == "admin" and data.get("password") == "secret":
        access_token = create_access_token(identity="admin")
        return jsonify(access_token=access_token), 200
    return jsonify(error="Invalid credentials"), 401

@api_bp.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    current_user = get_jwt_identity()
    return jsonify(logged_in_as=current_user), 200
```

---

## 3. Async Views in Flask 2.0+

Flask 2.0+ supports `async def` route handlers via `asgiref`.

```python
import httpx
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/async-github")
async def fetch_github_data():
    async with httpx.AsyncClient() as client:
        response = await client.get("https://api.github.com/zen")
        zen_message = response.text
    return jsonify(zen=zen_message)
```
