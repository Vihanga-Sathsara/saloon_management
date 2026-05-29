import mysql.connector

def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Vihanga@1234",
        database="salon_db"
    )