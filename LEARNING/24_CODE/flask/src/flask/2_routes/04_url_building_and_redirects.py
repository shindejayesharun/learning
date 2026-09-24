"""
04_url_building_and_redirects.py - Reverse Routing, Redirects & Error Handling

What you will learn here:
1. Why you should NEVER hardcode URLs in your code or templates.
2. How to use `url_for()` to build URLs dynamically using function names.
3. Passing path parameters and query parameters to `url_for()`.
4. Generating absolute external URLs (`_external=True`).
5. Redirecting users with `redirect(url_for(...))`.
6. Terminating requests early with `abort(status_code)`.
7. Creating custom error pages using `@app.errorhandler()`.
8. Trailing slash behavior (`strict_slashes=False` vs standard Flask behavior).

How to run:
    python 04_url_building_and_redirects.py
Then visit:
    http://127.0.0.1:5004/
"""

from flask import Flask, url_for, redirect, abort, render_template_string, jsonify

app = Flask(__name__)


# ==============================================================================
# 1. Target Routes for URL Building
# ==============================================================================
@app.route("/")
def home():
    return "Home Page"


@app.route("/profile/<username>")
def show_profile(username: str):
    return f"Displaying profile page for: {username}"


@app.route("/posts/<int:post_id>")
def show_post(post_id: int):
    return f"Displaying blog post #{post_id}"


# ==============================================================================
# 2. How `url_for()` Works
# ==============================================================================
# `url_for(endpoint_name, **values)` accepts the FUNCTION NAME as its first argument!
# Benefits:
# 1. Changing the URL path in @app.route does NOT break your links across the app.
# 2. Automatically handles URL character encoding (spaces, symbols).
# 3. Known path variables are inserted into the path; any extra variables become query strings!
@app.route("/demo-url-for")
def demo_url_for():
    # 1. URL to home:
    home_url = url_for("home")  # Returns: '/'

    # 2. URL with dynamic path parameter:
    profile_url = url_for("show_profile", username="Jayesh")  # Returns: '/profile/Jayesh'

    # 3. Extra keyword arguments automatically become query string parameters!
    post_url_with_query = url_for("show_post", post_id=10, highlight="true", referer="newsletter")
    # Returns: '/posts/10?highlight=true&referer=newsletter'

    # 4. Generate absolute/external URL (essential for emails, webhooks, or oauth callbacks)
    external_home_url = url_for("home", _external=True)
    # Returns: 'http://127.0.0.1:5004/'

    return {
        "home_url": home_url,
        "profile_url": profile_url,
        "post_url_with_query": post_url_with_query,
        "external_home_url": external_home_url,
        "explanation": "Notice how extra kwargs in url_for become query parameters!"
    }


# ==============================================================================
# 3. Redirects (`redirect()`)
# ==============================================================================
# Use `redirect()` to forward users to another route (HTTP 302 by default).
@app.route("/old-home")
def old_home():
    """Permanent or temporary redirection."""
    # Always combine redirect with url_for rather than hardcoding string paths!
    return redirect(url_for("home"))


@app.route("/login-success")
def login_success():
    """Simulates a login redirecting straight to the user's profile."""
    current_user = "Jayesh"
    return redirect(url_for("show_profile", username=current_user))


# ==============================================================================
# 4. Aborting Requests (`abort()`) & Custom Error Handlers
# ==============================================================================
# `abort(status_code)` raises an HTTP exception that halts request execution immediately.
@app.route("/secret-vault/<passcode>")
def secret_vault(passcode: str):
    if passcode != "open-sesame":
        # 403 = Forbidden
        abort(403)
    return "Welcome inside the top-secret vault!"


@app.route("/lookup-item/<int:item_id>")
def lookup_item(item_id: int):
    # If item doesn't exist, trigger 404 Not Found
    if item_id > 100:
        abort(404, description=f"Item #{item_id} was not found in our records.")
    return f"Item #{item_id} found and ready!"


# Custom 404 Not Found Error Handler
@app.errorhandler(404)
def page_not_found(error):
    """
    Catches all 404 errors across the entire app.
    Can return custom JSON or a styled HTML page.
    """
    return {
        "error": "Custom 404: Resource Not Found",
        "details": str(error),
        "suggestion": "Check the URL spelling or visit / for available endpoints."
    }, 404


# Custom 403 Forbidden Error Handler
@app.errorhandler(403)
def forbidden(error):
    return {
        "error": "Custom 403: Access Denied",
        "message": "You do not have permission to access this resource."
    }, 403


# ==============================================================================
# 5. Trailing Slash Behavior & strict_slashes
# ==============================================================================
# Case A: Route with trailing slash:
# Visiting /canonical/ works directly.
# Visiting /canonical will cause Flask to return a 301 redirect to /canonical/ (canonical URL).
@app.route("/canonical/")
def canonical_route():
    return "This route has a trailing slash: /canonical/"


# Case B: Route without trailing slash, but with `strict_slashes=False`:
# Allows the user to visit both /flexible and /flexible/ without any redirection!
@app.route("/flexible", strict_slashes=False)
def flexible_route():
    return "Accessible with OR without trailing slash (/flexible or /flexible/)!"


if __name__ == "__main__":
    print("\n--- Running 04_url_building_and_redirects.py on port 5004 ---")
    print("Test URLs:")
    print("  - http://127.0.0.1:5004/demo-url-for")
    print("  - http://127.0.0.1:5004/old-home (Redirects to /)")
    print("  - http://127.0.0.1:5004/login-success (Redirects to profile)")
    print("  - http://127.0.0.1:5004/lookup-item/150 (Triggers custom 404)")
    print("  - http://127.0.0.1:5004/secret-vault/wrong (Triggers custom 403)")
    print("  - http://127.0.0.1:5004/flexible and http://127.0.0.1:5004/flexible/\n")

    app.run(debug=True, port=5004)
