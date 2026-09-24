"""
test_routes.py - Automated Testing for Flask Routes

What you will learn here:
1. How to test Flask routes using `app.test_client()`.
2. Verifying HTTP status codes (200, 201, 302, 404).
3. Inspecting response JSON and HTML.
4. Testing dynamic converters, query strings, and redirects without running a live server.

How to run:
    python test_routes.py
"""

import sys
from app import app


def run_tests():
    print("\n" + "=" * 60)
    print("  Running Flask Route Verification Tests")
    print("=" * 60)

    # Create a simulated test client provided by Flask
    client = app.test_client()
    passed = 0
    total = 0

    def test(description, condition):
        nonlocal passed, total
        total += 1
        if condition:
            passed += 1
            print(f" [PASS] {description}")
        else:
            print(f" [FAIL] {description}")

    # 1. Test Home Dashboard
    res = client.get("/")
    test("GET / loads HTML dashboard (status 200)", res.status_code == 200 and b"Flask Route Master Showcase" in res.data)

    # 2. Test Dynamic String Route
    res = client.get("/hello/Jayesh")
    test("GET /hello/Jayesh returns JSON with greeting", res.status_code == 200 and res.json.get("message") == "Hello, Jayesh!")

    # 3. Test Integer Converter (Success)
    res = client.get("/posts/1")
    test("GET /posts/1 returns post 1 data", res.status_code == 200 and res.json.get("title") == "Understanding Flask Routing")

    # 4. Test Integer Converter (Missing ID -> 404)
    res = client.get("/posts/999")
    test("GET /posts/999 triggers 404 Not Found", res.status_code == 404 and res.json.get("status") == 404)

    # 5. Test Integer Converter (Type Mismatch -> Automatic 404)
    res = client.get("/posts/not-an-id")
    test("GET /posts/not-an-id rejected automatically by <int:> converter", res.status_code == 404)

    # 6. Test Float Converter
    res = client.get("/pricing/49.99")
    test("GET /pricing/49.99 returns price and tax calculation", res.status_code == 200 and res.json.get("with_tax") == 58.99)

    # 7. Test Path Converter (with slashes)
    res = client.get("/documents/path/to/my/guide.pdf")
    test("GET /documents/<path> captures multiple slashes", res.status_code == 200 and res.json.get("requested_path") == "path/to/my/guide.pdf")

    # 8. Test Custom Regex Converter
    res_valid = client.get("/coupons/SAVE-2026")
    res_invalid = client.get("/coupons/invalid_code")
    test("Custom Regex converter matches valid pattern", res_valid.status_code == 200 and res_valid.json.get("valid") is True)
    test("Custom Regex converter rejects invalid pattern", res_invalid.status_code == 404)

    # 9. Test Query Parameters & Search
    res = client.get("/search?q=Routing")
    test("GET /search?q=Routing filters results properly", res.status_code == 200 and res.json.get("count") == 1)

    # 10. Test URL Building & Redirect
    res = client.get("/go-to-post-1", follow_redirects=False)
    test("GET /go-to-post-1 returns 302 redirect", res.status_code == 302 and "/posts/1" in res.headers.get("Location", ""))

    # 11. Test Blueprints (API v1)
    res = client.get("/api/v1/ping")
    test("GET /api/v1/ping reaches API blueprint", res.status_code == 200 and res.json.get("status") == "pong")

    # 12. Test Blueprints (Admin)
    res = client.get("/admin/dashboard")
    test("GET /admin/dashboard reaches Admin blueprint", res.status_code == 200 and res.json.get("server") == "online")

    print("=" * 60)
    print(f"Results: {passed}/{total} tests passed successfully!")
    print("=" * 60 + "\n")

    return passed == total


if __name__ == "__main__":
    success = run_tests()
    sys.exit(0 if success else 1)
