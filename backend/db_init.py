import hashlib
import mysql.connector
import json

DB_HOST = "localhost"
DB_USER = "root"
DB_PASSWORD = "Vihanga@1234"

DB_NAME = "salon_db"


def init_database():
    try:
        # 1. CONNECT MYSQL (no DB)
        conn = mysql.connector.connect(
            host=DB_HOST,
            user=DB_USER,
            password=DB_PASSWORD
        )

        cursor = conn.cursor()

        # 2. CREATE DATABASE
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME}")
        print("Database checked/created")

        cursor.close()
        conn.close()

        # 3. CONNECT TO DATABASE
        conn = mysql.connector.connect(
            host=DB_HOST,
            user=DB_USER,
            password=DB_PASSWORD,
            database=DB_NAME
        )

        cursor = conn.cursor()

        # 4. USERS TABLE
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(50) NOT NULL DEFAULT 'user',
                status VARCHAR(20) DEFAULT 'Active',
                permissions JSON,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        """)
        print("Users table ready")

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS staffs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                position VARCHAR(100) NOT NULL,
                salary DECIMAL(10,2) DEFAULT 0,
                status VARCHAR(20) DEFAULT 'Active',
                weekly_leave_day VARCHAR(20),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        print("Staffs table ready")

        # 5. SAMPLE ADMIN PERMISSIONS
        permissions = {
            "users": True,
            "staffs": True,
            "customers": True,
            "appointments": True,
            "services": True,
            "products": True,
            "reports": True
        }

        # 6. INSERT DEFAULT ADMIN (if not exists)
        cursor.execute("""
            SELECT * FROM users WHERE username=%s
        """, ("admin",))

        admin = cursor.fetchone()

        if not admin:
            cursor.execute("""
                INSERT INTO users (username, password, role, status, permissions)
                VALUES (%s, %s, %s, %s, %s)
            """, (
                "admin",
                 hashlib.sha256("1234".encode()).hexdigest(),
                "admin",
                "Active",
                json.dumps(permissions)
            ))

            conn.commit()
            print("Default admin created (admin / 1234)")
        else:
            print("Admin already exists")

        cursor.close()
        conn.close()

        print("Database initialization completed successfully!")

    except Exception as e:
        print("DB Init Error:", str(e))


if __name__ == "__main__":
    init_database()