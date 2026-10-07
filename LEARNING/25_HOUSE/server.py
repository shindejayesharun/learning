#!/usr/bin/env python3
"""
Flat Plan Studio Local Server
Zero-dependency Python HTTP & File Sync Server
Serves the web application and syncs edits directly with house_map.md and flat302_editable_layout.svg
"""

import http.server
import json
import os
import sys
import webbrowser
from pathlib import Path

PORT = 8765
BASE_DIR = Path(__file__).resolve().parent
HOUSE_MAP_PATH = BASE_DIR / "house_map.md"
SVG_PATH = BASE_DIR / "flat302_editable_layout.svg"

class PlanStudioHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def do_GET(self):
        if self.path == "/api/status":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok", "project": "Flat Plan Studio"}).encode("utf-8"))
            return

        if self.path == "/api/load":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            if HOUSE_MAP_PATH.exists():
                content = HOUSE_MAP_PATH.read_text(encoding="utf-8")
                self.wfile.write(content.encode("utf-8"))
            else:
                self.wfile.write(b"{}")
            return

        return super().do_GET()

    def do_POST(self):
        if self.path == "/api/save":
            content_length = int(self.headers.get("Content-Length", 0))
            post_data = self.rfile.read(content_length)

            try:
                payload = json.loads(post_data.decode("utf-8"))
                house_map_content = payload.get("houseMapJson")
                svg_content = payload.get("svgContent")

                if house_map_content:
                    HOUSE_MAP_PATH.write_text(house_map_content, encoding="utf-8")
                    print(f"✓ Updated {HOUSE_MAP_PATH.name}")

                if svg_content:
                    SVG_PATH.write_text(svg_content, encoding="utf-8")
                    print(f"✓ Updated {SVG_PATH.name}")

                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()
                self.wfile.write(json.dumps({"success": True, "message": "Saved files successfully"}).encode("utf-8"))
            except Exception as e:
                self.send_response(500)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({"success": False, "error": str(e)}).encode("utf-8"))
            return

        self.send_response(404)
        self.end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

def run_server():
    server_address = ("", PORT)
    try:
        httpd = http.server.HTTPServer(server_address, PlanStudioHandler)
    except OSError:
        # Port might be in use, try alternate
        alt_port = PORT + 1
        httpd = http.server.HTTPServer(("", alt_port), PlanStudioHandler)
        print(f"Port {PORT} in use, using {alt_port}")

    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    url = f"http://localhost:{httpd.server_address[1]}/index.html"
    print("\n" + "=" * 60)
    print(" [FLAT PLAN STUDIO] House Map & Floor Plan Studio")
    print("=" * 60)
    print(f" Running live at: {url}")
    print(f" Directory:       {BASE_DIR}")
    print(" Press Ctrl+C to stop the server\n")

    httpd.serve_forever()

if __name__ == "__main__":
    run_server()
