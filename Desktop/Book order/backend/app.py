from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
import os
from auth import register_user, login_user, get_current_user
from routes import (
    get_books, create_book, update_book, delete_book,
    get_cart, add_to_cart, remove_from_cart, update_cart_quantity,
    create_order, get_orders, get_dashboard_stats,
    get_categories, get_users
)
from database import init_db, db
from models import Book, User
from datetime import datetime

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app, supports_credentials=True)

# Configuration
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = 86400  # 24 hours

# Initialize extensions
jwt = JWTManager(app)

# Initialize database
init_db(app)

# Function to add sample books
def add_sample_books():
    if Book.query.count() == 0:
        sample_books = [
            Book(
                title="The Great Gatsby",
                author="F. Scott Fitzgerald",
                price=12.99,
                stock=50,
                category="Classic",
                description="A classic novel of the Jazz Age.",
                cover_image="https://m.media-amazon.com/images/I/71FTb9X6wsL._AC_UF1000,1000_QL80_.jpg",
                rating=4.5
            ),
            Book(
                title="To Kill a Mockingbird",
                author="Harper Lee",
                price=14.99,
                stock=30,
                category="Fiction",
                description="A gripping tale of racial injustice.",
                cover_image="https://m.media-amazon.com/images/I/71FxgtFKcQL._AC_UF1000,1000_QL80_.jpg",
                rating=4.8
            ),
            Book(
                title="1984",
                author="George Orwell",
                price=10.99,
                stock=40,
                category="Dystopian",
                description="A dystopian social science fiction novel.",
                cover_image="https://m.media-amazon.com/images/I/71kxa1-0mfL._AC_UF1000,1000_QL80_.jpg",
                rating=4.7
            ),
            Book(
                title="Pride and Prejudice",
                author="Jane Austen",
                price=9.99,
                stock=60,
                category="Romance",
                description="A romantic novel of manners.",
                cover_image="https://m.media-amazon.com/images/I/71Q1tPupKjL._AC_UF1000,1000_QL80_.jpg",
                rating=4.6
            ),
            Book(
                title="The Hobbit",
                author="J.R.R. Tolkien",
                price=15.99,
                stock=25,
                category="Fantasy",
                description="A fantasy novel and children's book.",
                cover_image="https://m.media-amazon.com/images/I/710+HcoP38L._AC_UF1000,1000_QL80_.jpg",
                rating=4.9
            ),
            Book(
                title="The Catcher in the Rye",
                author="J.D. Salinger",
                price=11.99,
                stock=35,
                category="Coming-of-Age",
                description="A story about teenage alienation.",
                cover_image="https://m.media-amazon.com/images/I/81OthjkJBuL._AC_UF1000,1000_QL80_.jpg",
                rating=4.3
            ),
            Book(
                title="Brave New World",
                author="Aldous Huxley",
                price=13.49,
                stock=28,
                category="Science Fiction",
                description="A dystopian novel set in a futuristic World State.",
                cover_image="https://m.media-amazon.com/images/I/81zE42gT3xL._AC_UF1000,1000_QL80_.jpg",
                rating=4.2
            ),
            Book(
                title="Moby-Dick",
                author="Herman Melville",
                price=16.99,
                stock=22,
                category="Adventure",
                description="The voyage of the whaling ship Pequod.",
                cover_image="https://m.media-amazon.com/images/I/71Iq8RqCBjL._AC_UF1000,1000_QL80_.jpg",
                rating=4.0
            )
        ]
        try:
            db.session.add_all(sample_books)
            db.session.commit()
            print("Sample books added successfully!")
        except Exception as e:
            db.session.rollback()
            print(f"Error adding sample books: {e}")

# Create application context and add sample books
with app.app_context():
    # Create admin user if not exists
    admin = User.query.filter_by(username='admin').first()
    if not admin:
        admin = User(
            username='admin',
            email='admin@bookstore.com',
            role='admin',
            is_active=True
        )
        admin.set_password('Admin@123')
        try:
            db.session.add(admin)
            db.session.commit()
            print("Admin user created successfully!")
        except Exception as e:
            db.session.rollback()
            print(f"Error creating admin user: {e}")
    
    # Add sample books
    add_sample_books()

# Auth Routes
@app.route('/api/register', methods=['POST'])
def register():
    return register_user()

@app.route('/api/login', methods=['POST'])
def login():
    return login_user()

@app.route('/api/me', methods=['GET'])
def me():
    return get_current_user()

# Book Routes
@app.route('/api/books', methods=['GET'])
def books_list():
    return get_books()

@app.route('/api/books', methods=['POST'])
def books_create():
    return create_book()

@app.route('/api/books/<int:book_id>', methods=['PUT'])
def books_update(book_id):
    return update_book(book_id)

@app.route('/api/books/<int:book_id>', methods=['DELETE'])
def books_delete(book_id):
    return delete_book(book_id)

# Cart Routes
@app.route('/api/cart', methods=['GET'])
def cart_list():
    return get_cart()

@app.route('/api/cart', methods=['POST'])
def cart_add():
    return add_to_cart()

@app.route('/api/cart/<int:cart_item_id>', methods=['DELETE'])
def cart_remove(cart_item_id):
    return remove_from_cart(cart_item_id)

@app.route('/api/cart/<int:cart_item_id>', methods=['PUT'])
def cart_update(cart_item_id):
    return update_cart_quantity(cart_item_id)

# Order Routes
@app.route('/api/orders', methods=['POST'])
def orders_create():
    return create_order()

@app.route('/api/orders', methods=['GET'])
def orders_list():
    return get_orders()

# Dashboard Routes
@app.route('/api/dashboard/stats', methods=['GET'])
def dashboard_stats():
    return get_dashboard_stats()

# Category Routes
@app.route('/api/categories', methods=['GET'])
def categories_list():
    return get_categories()

# User Management Routes (Admin)
@app.route('/api/admin/users', methods=['GET'])
def admin_users():
    return get_users()

# Health Check
@app.route('/api/health', methods=['GET'])
def health_check():
    return {'status': 'healthy', 'service': 'Bookstore API'}

if __name__ == '__main__':
    print("Starting Bookstore Management System...")
    print("Server running on http://localhost:5000")
    print("API Documentation:")
    print("  GET  /api/health           - Health check")
    print("  POST /api/register         - Register user")
    print("  POST /api/login            - Login")
    print("  GET  /api/books            - Get all books")
    print("  GET  /api/categories       - Get categories")
    print("\nDefault Admin Credentials:")
    print("  Username: admin")
    print("  Password: Admin@123")
    app.run(debug=True, port=5000)