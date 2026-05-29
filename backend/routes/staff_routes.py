import json
from db import get_db

def get_staff(self):
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("""
            SELECT id, name, position,CAST(salary AS FLOAT) as salary, status
            FROM staffs
            """)

        staff = cursor.fetchall()

        self.send_json({
            "status": "success",
            "staff": staff
        }, 200)

    except Exception as e:
        self.send_json({"status": "error", "message": str(e)}, 500)

def add_staff(self):
    try:
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)
        data = json.loads(body.decode("utf-8"))

        name = data.get("name")
        position = data.get("position")
        salary = data.get("salary")
        weekly_leave_day = data.get("weekly_leave_day")

        db = get_db()
        cursor = db.cursor()

        # optional validation
        if not name or not position:
            self.send_json({
                "status": "error",
                "message": "Name and position required"
            }, 400)
            return

        # INSERT INTO STAFF TABLE
        cursor.execute("""
            INSERT INTO staffs (name, position, salary, status, weekly_leave_day)
            VALUES (%s, %s, %s, %s, %s)
        """, (
            name,
            position,
            salary,
            weekly_leave_day,
            "Active"
        ))

        db.commit()

        self.send_json({
            "status": "success",
            "message": "Staff saved successfully"
        }, 201)

    except Exception as e:
        self.send_json({
            "status": "error",
            "message": str(e)
        }, 500)