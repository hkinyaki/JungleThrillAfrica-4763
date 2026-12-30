#!/usr/bin/env python3
"""
Prerender SPA routes to static HTML for SEO.

Boots the built Bun server, visits each route in .routes.json with a real
headless Chrome, waits for the React app + <Seo> head mutations to settle,
then writes the fully-rendered HTML back into dist/ at:
  - dist/index.html              (for "/")
  - dist/<route>.html            (e.g. dist/about.html)
  - dist/<route>/index.html      (nested, e.g. dist/journeys/see-it-all/index.html)

Run: python3 scripts/prerender.py   (from packages/web, after vite build + sitemap)
"""
import json
import os
import signal
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
WEB_DIR = HERE.parent
DIST = WEB_DIR / "dist"
PORT = 4317
BASE = f"http://localhost:{PORT}"
CHROME = next(
    (c for c in ("/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium") if os.path.exists(c)),
    None,
)


def soft_exit(msg):
    """Never fail the publish over prerendering: the SPA still serves every route."""
    print(f"WARNING: prerender skipped: {msg}", file=sys.stderr)
    sys.exit(0)

routes_file = DIST / ".routes.json"
if not routes_file.exists():
    soft_exit("dist/.routes.json missing (run generate-sitemap first)")

routes = json.loads(routes_file.read_text())
print(f"Prerendering {len(routes)} routes...")

# Boot the production server
env = dict(os.environ)
env["PORT"] = str(PORT)
# Prerender only renders static pages; the DB is never queried. If the build
# env strips DATABASE_URL (e.g. Turbo strict env), boot against a throwaway file DB.
if not env.get("DATABASE_URL"):
    env["DATABASE_URL"] = "file:/tmp/jta-prerender.db"
    print("note: DATABASE_URL not set, using throwaway local DB for prerender")
server = subprocess.Popen(
    ["bun", "src/server.ts"],
    cwd=str(WEB_DIR),
    env=env,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
    preexec_fn=os.setsid,
)


def shutdown():
    try:
        os.killpg(os.getpgid(server.pid), signal.SIGTERM)
    except Exception:
        pass


try:
    # Wait for server readiness
    import urllib.request

    ready = False
    for _ in range(60):
        try:
            urllib.request.urlopen(BASE, timeout=1)
            ready = True
            break
        except Exception:
            time.sleep(0.5)
    if not ready:
        shutdown()
        soft_exit("server did not become ready")

    with sync_playwright() as p:
        launch = {"args": ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]}
        if CHROME:
            launch["executable_path"] = CHROME
        try:
            browser = p.chromium.launch(**launch)
        except Exception as e:
            shutdown()
            soft_exit(f"could not launch Chrome ({e})")
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        # Skip heavy assets: HTML/head output doesn't depend on them. Cuts time + memory.
        page.route(
            "**/*",
            lambda r: r.abort()
            if r.request.resource_type in ("image", "media", "font")
            or "googletagmanager" in r.request.url
            or "google-analytics" in r.request.url
            else r.continue_(),
        )

        written = 0
        for route in routes:
            url = BASE + route
            try:
                page.goto(url, wait_until="networkidle", timeout=20000)
            except Exception:
                try:
                    page.goto(url, wait_until="load", timeout=20000)
                except Exception as e:
                    print(f"  ! {route} skipped ({e})", file=sys.stderr)
                    continue
            # Let React render + <Seo> useEffect run
            page.wait_for_timeout(600)
            try:
                page.wait_for_selector("#root > *", timeout=8000)
            except Exception:
                pass

            html = page.content()

            if route == "/":
                out = DIST / "index.html"
            else:
                clean = route.strip("/")
                out = DIST / f"{clean}.html"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(html, encoding="utf-8")
            written += 1
            print(f"  ✓ {route} -> {out.relative_to(DIST)}")

        browser.close()
        print(f"Prerendered {written} routes.")
finally:
    shutdown()
