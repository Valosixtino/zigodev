#!/usr/bin/env python3
"""Check public portfolio links from outside the visitor's browser."""

import concurrent.futures
import json
import re
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "app-trabajos/app.js"
OUTPUT = ROOT / "data/project-status.json"
PROJECT_RE = re.compile(r'\{\s*id:\s*(\d+),\s*name:\s*"[^"]*"[^{}]*?\burl:\s*"([^"]+)"')


def check(project):
    project_id, url = project
    state = "issue"
    for attempt in range(2):
        request = urllib.request.Request(
            url,
            headers={"User-Agent": "Mozilla/5.0 (compatible; ZigoDevPortfolioCheck/1.0)"},
        )
        try:
            with urllib.request.urlopen(request, timeout=7) as response:
                # A small HTML response is enough; no assets or personal data are read.
                content_type = response.headers.get("Content-Type", "").lower()
                state = "online" if "text/html" in content_type else "issue"
        except (urllib.error.URLError, TimeoutError, OSError):
            state = "issue"
        if state == "online":
            break
        if attempt == 0:
            time.sleep(1)
    return project_id, {"state": state}


def main():
    result = check_all()
    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Revisados {len(result['projects'])} proyectos; {sum(s['state'] == 'issue' for s in result['projects'].values())} requieren revisión")


def check_all():
    projects = PROJECT_RE.findall(SOURCE.read_text(encoding="utf-8"))
    if not projects:
        raise SystemExit("No se encontraron proyectos en app-trabajos/app.js")
    with concurrent.futures.ThreadPoolExecutor(max_workers=64) as executor:
        statuses = dict(executor.map(check, projects))
    result = {
        "checkedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "projects": statuses,
    }
    return result


if __name__ == "__main__":
    main()
