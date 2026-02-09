import sqlite3
import os

# Test database creation
try:
    os.makedirs('data', exist_ok=True)
    conn = sqlite3.connect('data/test.db')
    print("Database created successfully!")
    conn.close()
except Exception as e:
    print(f"Error: {e}")