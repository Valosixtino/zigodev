#!/usr/bin/env python3
"""On-demand status endpoint for the static portfolio."""

import json
import os
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from check_project_status import check_all

STATUS_FILE = Path(__file__).resolve().parents[1] / "data/project-status.json"
status_lock = threading.Lock()
status_snapshot = json.loads(STATUS_FILE.read_text(encoding="utf-8"))
checking = False


def refresh_status():
    global status_snapshot, checking
    try:
        fresh = check_all()
        with status_lock:
            status_snapshot = fresh
    finally:
        with status_lock:
            checking = False


def current_status(start_check=False):
    global checking
    with status_lock:
        if start_check and not checking:
            checking = True
            threading.Thread(target=refresh_status, daemon=True).start()
        return {**status_snapshot, "checking": checking}

ALLOWED_ORIGINS = {
    "https://zigodev.com.ar",
    "https://www.zigodev.com.ar",
    "https://zigodev-static.onrender.com",
}


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/health":
            payload = {"ok": True}
        elif path == "/api/project-status":
            payload = current_status(start_check=True)
        elif path == "/api/project-status/result":
            payload = current_status()
        else:
            self.send_error(404)
            return

        data = json.dumps(payload).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        origin = self.headers.get("Origin")
        if origin in ALLOWED_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.end_headers()
        self.wfile.write(data)


if __name__ == "__main__":
    ThreadingHTTPServer(("0.0.0.0", int(os.environ.get("PORT", "10000"))), Handler).serve_forever()
