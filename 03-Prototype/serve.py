# Static server for the prototype that tells the browser never to reuse old files,
# so every edit shows on a normal reload. Run inside 03-Prototype: python3 serve.py
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class NoCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


ThreadingHTTPServer(('localhost', 8000), partial(NoCache, directory=Path(__file__).parent)).serve_forever()
