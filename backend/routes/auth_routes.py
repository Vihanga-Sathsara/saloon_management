import hashlib
import json
from db import get_db


def login(self):
    try:
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)
        data = json.loads(body.decode("utf-8"))

        username = data.get("username", "").strip()
        password = data.get("password", "").strip()

        if not username or not password:
            self.send_json({"status": "error", "message": "Missing fields"}, 400)
            return

            # hash password
        password_hash = hashlib.sha256(password.encode()).hexdigest()

        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("""
            SELECT id, username, role, permissions, status
            FROM users
            WHERE username=%s AND password=%s
            """, (username, password_hash))

        user = cursor.fetchone()

        if not user:
            self.send_json({"status": "fail", "message": "Invalid credentials"}, 401)
            return

        if user.get("status", "").lower() != "active":
            self.send_json({"status": "fail", "message": "User inactive"}, 403)
            return

            # safe permissions parse
        try:
            user["permissions"] = json.loads(user["permissions"] or "{}")
        except:
            user["permissions"] = {}

        self.send_json({
            "status": "success",
            "user": user
        }, 200)

    except Exception as e:
        self.send_json({
            "status": "error",
             "message": str(e)
        }, 500)
