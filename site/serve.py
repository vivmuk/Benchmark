#!/usr/bin/env python3
"""Static server for the BenchmarkViv site.

`python3 -m http.server` sends every asset uncompressed: data.js is ~190 KB of JSON,
speedlab.js ~110 KB, app.js ~33 KB. Gzip cuts the first screen's text by about four
times; images (JPEG) go through untouched. Text is compressed once per file version
and kept in memory; images are cached for a day, code is revalidated (304).
"""
import gzip
import os
import sys
import time
from email.utils import parsedate_to_datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

ROOT = os.path.dirname(os.path.abspath(__file__))
TEXT_EXT = {".html", ".js", ".css", ".json", ".svg", ".txt", ".md"}
IMAGE_EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".woff2"}
MIME = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8", ".json": "application/json",
    ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
    ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon",
    ".woff2": "font/woff2", ".woff": "font/woff",
    ".txt": "text/plain; charset=utf-8",
}
# path -> (mtime_ns, size, raw bytes, gzipped bytes or None)
_cache = {}


def _read(path):
    st = os.stat(path)
    key = (st.st_mtime_ns, st.st_size)
    hit = _cache.get(path)
    if hit and hit[0] == key[0] and hit[1] == key[1]:
        return hit[2], hit[3]
    with open(path, "rb") as fh:
        raw = fh.read()
    ext = os.path.splitext(path)[1].lower()
    gz = gzip.compress(raw, 6) if ext in TEXT_EXT else None
    _cache[path] = (key[0], key[1], raw, gz)
    return raw, gz


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args):
        pass

    def _serve(self, head_only):
        path = urlsplit(self.path).path
        if path.endswith("/"):
            path += "index.html"
        full = os.path.normpath(os.path.join(ROOT, path.lstrip("/")))
        if not full.startswith(ROOT + os.sep) or not os.path.isfile(full):
            self.send_error(404)
            return
        ext = os.path.splitext(full)[1].lower()
        mtime = os.path.getmtime(full)
        raw, gz = _read(full)
        last_mod = time.strftime("%a, %d %b %Y %H:%M:%S GMT", time.localtime(mtime))
        ims = self.headers.get("If-Modified-Since")
        if ims:
            try:
                if parsedate_to_datetime(ims).timestamp() >= int(mtime):
                    self.send_response(304)
                    self.send_header("Last-Modified", last_mod)
                    self.send_header("Cache-Control", self._cache_ctl(ext))
                    self.end_headers()
                    return
            except Exception:
                pass
        use_gz = gz is not None and "gzip" in (self.headers.get("Accept-Encoding") or "")
        body = gz if use_gz else raw
        self.send_response(200)
        self.send_header("Content-Type", MIME.get(ext, "application/octet-stream"))
        if use_gz:
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Last-Modified", last_mod)
        self.send_header("Cache-Control", self._cache_ctl(ext))
        self.end_headers()
        if not head_only:
            self.wfile.write(body)

    @staticmethod
    def _cache_ctl(ext):
        return "public, max-age=86400" if ext in IMAGE_EXT else "no-cache"

    def do_GET(self):
        self._serve(False)

    def do_HEAD(self):
        self._serve(True)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get("PORT", "8080"))
    srv = ThreadingHTTPServer(("0.0.0.0", port), Handler)
    print("serving %s on :%d (gzip on)" % (ROOT, port), flush=True)
    srv.serve_forever()
