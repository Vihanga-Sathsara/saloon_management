import hashlib
import json

from db import get_db


def get_users(self):
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("""
            SELECT id, username, role, status, permissions
            FROM users
            """)

        users = cursor.fetchall()

        self.send_json({
            "status": "success",
            "users": users
        }, 200)

    except Exception as e:
        self.send_json({"status": "error", "message": str(e)}, 500)

def add_user(self):
    try:
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)
        data = json.loads(body.decode("utf-8"))

        username = data.get("username")
        password = data.get("password")
        role = data.get("role")
        permissions = data.get("permissions") or {}

        db = get_db()
        cursor = db.cursor()

        cursor.execute("SELECT id FROM users WHERE username=%s", (username,))
        if cursor.fetchone():
            self.send_json({
                "status": "error",
                "message": "Username already exists"
            }, 400)
            return

        password = hashlib.sha256(password.encode()).hexdigest()

        cursor.execute("""
            INSERT INTO users (username, password, role, status, permissions)
            VALUES (%s, %s, %s, %s, %s)
            """, (
            username,
            password,
            role,
            "Active",
            json.dumps(permissions)
        ))

        db.commit()

        self.send_json({
            "status": "success",
            "message": "User saved successfully"
        }, 201)

    except Exception as e:
        self.send_json({
            "status": "error",
            "message": str(e)
        }, 500)

def toggle_status(self):
    try:

        print("TOGGLE API CALLED")

        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)

        print("RAW BODY:", body)

        data = json.loads(body.decode("utf-8"))

        print("DATA:", data)

        user_id = data.get("id")

        print("USER ID:", user_id)

        db = get_db()

        cursor = db.cursor(dictionary=True)

        cursor.execute(
            "SELECT * FROM users WHERE id=%s",
            (user_id,)
        )

        user = cursor.fetchone()

        print("USER:", user)

        if not user:
            self.send_json({
                "status": "fail",
                "message": "User not found"
            }, 404)
            return

        current_status = user["status"]

        if current_status == "Active":
            new_status = "Inactive"
        else:
            new_status = "Active"

        print("NEW STATUS:", new_status)

        cursor.execute(
            "UPDATE users SET status=%s WHERE id=%s",
            (new_status, user_id)
        )

        db.commit()

        self.send_json({
            "status": "success",
            "new_status": new_status
        }, 200)

    except Exception as e:

        print("TOGGLE STATUS ERROR:")
        print(str(e))

        self.send_json({
            "status": "error",
            "message": str(e)
        }, 500)
