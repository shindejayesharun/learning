"""
05_request_methods_and_crud.py - Handling Methods, Request Payloads & RESTful CRUD

What you will learn here:
1. Difference between `request.form` (HTML form submissions) and `request.get_json()` (JSON APIs).
2. Inspecting request metadata: `request.method`, `request.headers`, `request.content_type`.
3. Complete RESTful CRUD routing pattern for an in-memory Resource (Tasks):
   - GET    /api/tasks          -> List all tasks
   - POST   /api/tasks          -> Create a new task (201 Created)
   - GET    /api/tasks/<id>     -> Get specific task (404 if missing)
   - PUT    /api/tasks/<id>     -> Update a task
   - DELETE /api/tasks/<id>     -> Delete a task
4. Embedded HTML form demo to test submissions directly from the browser!

How to run:
    python 05_request_methods_and_crud.py
Then visit:
    http://127.0.0.1:5005/
"""

from flask import Flask, request, jsonify, abort

app = Flask(__name__)

# In-memory database of tasks
TASKS_DB = {
    1: {"id": 1, "title": "Learn Flask Basics", "completed": True},
    2: {"id": 2, "title": "Master Flask Routing", "completed": False},
}
NEXT_ID = 3


# ==============================================================================
# 1. Inspecting Request Metadata
# ==============================================================================
@app.route("/api/inspect", methods=["GET", "POST", "PUT", "DELETE"])
def inspect_request():
    """
    Echoes back the client's request properties so you can see how Flask exposes them.
    """
    return {
        "method": request.method,
        "content_type": request.content_type,
        "is_json": request.is_json,
        "headers": dict(request.headers),
        "query_params": dict(request.args),
    }


# ==============================================================================
# 2. RESTful Resource Routes: /api/tasks
# ==============================================================================

# Route 1: Collection Endpoint (GET to list, POST to create)
@app.route("/api/tasks", methods=["GET", "POST"])
def tasks_collection():
    global NEXT_ID

    if request.method == "GET":
        # Return all tasks as a list
        return jsonify(list(TASKS_DB.values()))

    elif request.method == "POST":
        # Ensure client sent JSON
        if not request.is_json:
            return {"error": "Content-Type must be application/json"}, 415

        data = request.get_json()

        # Validate payload
        if not data or "title" not in data or not data["title"].strip():
            return {"error": "Field 'title' is required and cannot be empty."}, 400

        new_task = {
            "id": NEXT_ID,
            "title": data["title"].strip(),
            "completed": bool(data.get("completed", False))
        }
        TASKS_DB[NEXT_ID] = new_task
        NEXT_ID += 1

        # Return the created resource with HTTP 201 Created status
        return jsonify(new_task), 201


# Route 2: Individual Item Endpoint (GET to read, PUT to update, DELETE to remove)
@app.route("/api/tasks/<int:task_id>", methods=["GET", "PUT", "DELETE"])
def task_item(task_id: int):
    # Check existence
    if task_id not in TASKS_DB:
        return {"error": f"Task #{task_id} not found"}, 404

    task = TASKS_DB[task_id]

    if request.method == "GET":
        return jsonify(task)

    elif request.method == "PUT":
        if not request.is_json:
            return {"error": "Content-Type must be application/json"}, 415

        data = request.get_json()
        if "title" in data and data["title"].strip():
            task["title"] = data["title"].strip()
        if "completed" in data:
            task["completed"] = bool(data["completed"])

        return jsonify({"message": "Task updated successfully", "task": task})

    elif request.method == "DELETE":
        deleted = TASKS_DB.pop(task_id)
        return jsonify({"message": f"Task #{task_id} ('{deleted['title']}') deleted successfully."})


# ==============================================================================
# 3. Handling HTML Form Submissions (`request.form`)
# ==============================================================================
# Traditional web forms send data as 'application/x-www-form-urlencoded'.
# Flask parses this into `request.form`.
@app.route("/web-form", methods=["GET", "POST"])
def handle_web_form():
    if request.method == "POST":
        # Read fields from form
        username = request.form.get("username", "").strip()
        comment = request.form.get("comment", "").strip()

        return f"""
        <h2>Form Submission Received!</h2>
        <p><strong>Username:</strong> {username}</p>
        <p><strong>Comment:</strong> {comment}</p>
        <br>
        <a href="/web-form">Submit another response</a>
        """

    # If GET, display HTML form
    return """
    <h2>Test HTML Form (request.form)</h2>
    <form method="POST" action="/web-form">
        <label>Username: <input type="text" name="username" required></label><br><br>
        <label>Comment:<br><textarea name="comment" rows="3" cols="30" required></textarea></label><br><br>
        <button type="submit">Submit Form</button>
    </form>
    <br><a href="/">Back to Home</a>
    """


# Home helper view
@app.route("/")
def home():
    return """
    <h2>Flask Methods, Payloads & CRUD Demo</h2>
    <ul>
        <li><a href="/web-form">/web-form</a> (Interactive HTML form testing request.form)</li>
        <li><a href="/api/inspect">/api/inspect</a> (Inspect HTTP request headers and metadata)</li>
        <li><a href="/api/tasks">/api/tasks</a> (GET all tasks)</li>
        <li><a href="/api/tasks/1">/api/tasks/1</a> (GET single task #1)</li>
        <li><a href="/api/tasks/999">/api/tasks/999</a> (GET missing task -> 404)</li>
    </ul>

    <h3>Test with curl in terminal:</h3>
    <pre>
# 1. Create a task (POST):
curl -X POST http://127.0.0.1:5005/api/tasks -H "Content-Type: application/json" -d "{\\"title\\": \\"Build REST API\\", \\"completed\\": false}"

# 2. Update a task (PUT):
curl -X PUT http://127.0.0.1:5005/api/tasks/2 -H "Content-Type: application/json" -d "{\\"completed\\": true}"

# 3. Delete a task (DELETE):
curl -X DELETE http://127.0.0.1:5005/api/tasks/1
    </pre>
    """


if __name__ == "__main__":
    print("\n--- Running 05_request_methods_and_crud.py on port 5005 ---")
    app.run(debug=True, port=5005)
