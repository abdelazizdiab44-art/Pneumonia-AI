import argparse
import json
import tempfile
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from zipfile import BadZipFile, ZipFile

from predictor import Predictor, classification


ROOT = Path(__file__).resolve().parent
MODEL = ROOT / "pneumonia_detection_model.keras"
MIB = 1024 * 1024
ASSETS = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
    "/web-model.js": ("web-model.js", "text/javascript; charset=utf-8"),
    "/lungs.webp": ("lungs.webp", "image/webp"),
}


class Server(ThreadingHTTPServer):
    def __init__(self, port, temp):
        super().__init__(("127.0.0.1", port), Handler)
        self.url = f"http://127.0.0.1:{self.server_port}"
        self.active_model = MODEL
        self.temp_model = Path(temp) / "selected.keras"
        self.predictor = Predictor()
        self.lock = threading.Lock()

    def replace_model(self, data):
        with ZipFile(BytesIO(data)) as archive:
            names = set(archive.namelist())
            if not {"config.json", "model.weights.h5"}.issubset(names):
                raise ValueError("Unexpected Keras archive contents")
        with self.lock:
            candidate = self.temp_model.with_name("pending.keras")
            candidate.write_bytes(data)
            candidate.replace(self.temp_model)
            self.active_model = self.temp_model
            self.predictor = Predictor()

    def predict_image(self, data):
        from PIL import Image

        with Image.open(BytesIO(data)) as image:
            if image.format not in {"JPEG", "PNG", "BMP"} or image.width * image.height > 25_000_000:
                raise ValueError("Unsupported image")
            image.verify()
        with self.lock:
            if not self.active_model.is_file():
                raise FileNotFoundError("No model")
            return self.predictor.predict(self.active_model, data)


class Handler(BaseHTTPRequestHandler):
    def local_host(self):
        return self.headers.get("Host") == f"127.0.0.1:{self.server.server_port}"

    def send_data(self, status, body, content_type):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'self'; img-src 'self' blob:; frame-ancestors 'none'")
        self.send_header("Referrer-Policy", "no-referrer")
        self.end_headers()
        self.wfile.write(body)

    def send_json(self, status, body):
        self.send_data(status, json.dumps(body, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8")

    def do_GET(self):
        if not self.local_host():
            self.send_error(403)
        elif self.path in ASSETS:
            path, content_type = ASSETS[self.path]
            self.send_data(200, (ROOT / "public" / path).read_bytes(), content_type)
        elif self.path == "/api/status":
            self.send_json(200, {"ready": self.server.active_model.is_file()})
        else:
            self.send_error(404)

    def do_POST(self):
        is_model = self.path == "/api/model"
        if self.path not in {"/api/model", "/api/predict"}:
            self.send_error(404)
            return
        if (not self.local_host() or self.headers.get("Origin") != self.server.url
                or self.headers.get("X-Local-Client") != "pneumonia"):
            self.send_json(403, {"error": "افتحي الصفحة من التطبيق المحلي."})
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            size = 0
        if not 0 < size <= (128 if is_model else 25) * MIB:
            self.send_json(400, {"error": "حجم الملف أكبر من المسموح أو الملف فاضي."})
            return

        data = self.rfile.read(size)
        if len(data) != size:
            self.send_json(400, {"error": "الملف ما وصلش كامل."})
            return
        if is_model:
            try:
                self.server.replace_model(data)
            except (BadZipFile, OSError, ValueError):
                self.send_json(400, {"error": "اختاري ملف .keras اللي حفظتيه من آخر خلية في الـNotebook."})
            else:
                self.send_json(200, {"ready": True})
            return

        try:
            score = self.server.predict_image(data)
        except ImportError:
            self.send_json(503, {"error": "ثبّتي مكتبات النموذج من Install_Model_Support.cmd، وبعدها اقفلي Launch.cmd وافتحيه من جديد."})
        except FileNotFoundError:
            self.send_json(409, {"error": "اختاري ملف النموذج الأول."})
        except Exception as error:
            self.log_error("Prediction failed (%s)", type(error).__name__)
            self.send_json(422, {"error": "التوقّع ما اشتغلش. تأكدي إن الصورة سليمة وإن ملف النموذج من الـNotebook."})
        else:
            self.send_json(200, {"label": classification(score), "score": score})


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=0)
    parser.add_argument("--no-browser", action="store_true")
    options = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="pneumonia-web-") as temp, Server(options.port, temp) as server:
        print(f"Local URL: {server.url}", flush=True)
        if not options.no_browser:
            webbrowser.open(server.url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
