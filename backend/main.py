from http.server import BaseHTTPRequestHandler, HTTPServer
import json

from routes.staff_routes import add_staff, get_staff
from db_init import init_database
from routes.auth_routes import login
from routes.user_routes import get_users, add_user, toggle_status

init_database()


class Handler(BaseHTTPRequestHandler):

    def send_json(self, data, status=200):
        response = json.dumps(data).encode()

        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.end_headers()

        self.wfile.write(response)

    # CORS
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.end_headers()

    # GET
    def do_GET(self):
        path = self.path.split("?")[0].rstrip("/")

        if path == "/users":
            get_users(self)

        elif path == "/staff":
            get_staff(self)

        else:
            self.send_json({"status": "server running"})

    def do_POST(self):
        path = self.path.split("?")[0].rstrip("/")

        if path == "/login":
            login(self)

        elif path == "/add-user":
            add_user(self)

        elif path == "/toggle-status":
            toggle_status(self)

        elif path == "/add-staff":
            add_staff(self)

        else:
            self.send_json({"error": "Not Found"}, 404)


print("Server running on http://localhost:8000")
HTTPServer(("localhost", 8000), Handler).serve_forever()