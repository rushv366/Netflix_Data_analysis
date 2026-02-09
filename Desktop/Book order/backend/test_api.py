import requests
import json
import time

BASE_URL = "http://localhost:5000/api"

def print_response(response):
    print(f"Status: {response.status_code}")
    try:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Response: {response.text}")

def test_api():
    print("=" * 60)
    print("BOOKSTORE MANAGEMENT SYSTEM - API TESTING")
    print("=" * 60)
    
    # Test 1: Health Check
    print("\n1. 🩺 HEALTH CHECK")
    response = requests.get(f"{BASE_URL}/health")
    print_response(response)
    
    # Test 2: Get Books
    print("\n2. 📚 GET ALL BOOKS")
    response = requests.get(f"{BASE_URL}/books")
    print(f"Status: {response.status_code}")
    books = response.json()
    print(f"Found {len(books)} books")
    if books:
        print(f"First book: {books[0]['title']} by {books[0]['author']} - ${books[0]['price']}")
    
    # Test 3: Get Categories
    print("\n3. 🏷️ GET CATEGORIES")
    response = requests.get(f"{BASE_URL}/categories")
    print_response(response)
    
    # Test 4: Register New User
    print("\n4. 👤 REGISTER NEW USER")
    timestamp = int(time.time())
    user_data = {
        "username": f"testuser_{timestamp}",
        "email": f"test{timestamp}@example.com",
        "password": "Test@12345"
    }
    response = requests.post(f"{BASE_URL}/register", json=user_data)
    print_response(response)
    
    if response.status_code == 201:
        test_username = user_data["username"]
        test_password = user_data["password"]
    else:
        # Try with different username if exists
        test_username = "testuser"
        test_password = "Test@12345"
    
    # Test 5: Login
    print("\n5. 🔐 USER LOGIN")
    login_data = {
        "username": test_username,
        "password": test_password
    }
    response = requests.post(f"{BASE_URL}/login", json=login_data)
    print(f"Status: {response.status_code}")
    
    token = None
    if response.status_code == 200:
        auth_data = response.json()
        token = auth_data['access_token']
        print("✅ Login successful!")
        print(f"User: {auth_data['user']['username']}")
        print(f"Role: {auth_data['user']['role']}")
        print(f"Token: {token[:50]}...")
    else:
        print("❌ Login failed")
        print_response(response)
        return
    
    headers = {"Authorization": f"Bearer {token}"}
    
    # Test 6: Get Current User
    print("\n6. 👤 GET CURRENT USER INFO")
    response = requests.get(f"{BASE_URL}/me", headers=headers)
    print_response(response)
    
    # Test 7: Add to Cart (if books available)
    if books:
        print("\n7. 🛒 ADD BOOK TO CART")
        cart_data = {
            "book_id": books[0]["id"],
            "quantity": 2
        }
        response = requests.post(f"{BASE_URL}/cart", json=cart_data, headers=headers)
        print_response(response)
        
        # Test 8: Get Cart Items
        print("\n8. 🛍️ GET CART ITEMS")
        response = requests.get(f"{BASE_URL}/cart", headers=headers)
        print_response(response)
    
    # Test 9: Admin Login
    print("\n9. 👑 ADMIN LOGIN TEST")
    admin_data = {
        "username": "admin",
        "password": "Admin@123"
    }
    response = requests.post(f"{BASE_URL}/login", json=admin_data)
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        admin_auth = response.json()
        admin_token = admin_auth['access_token']
        admin_headers = {"Authorization": f"Bearer {admin_token}"}
        print("✅ Admin login successful!")
        
        # Test 10: Get Dashboard Stats (Admin only)
        print("\n10. 📊 GET DASHBOARD STATS (Admin Only)")
        response = requests.get(f"{BASE_URL}/dashboard/stats", headers=admin_headers)
        print_response(response)
    
    print("\n" + "=" * 60)
    print("API TESTING COMPLETED! ✅")
    print("=" * 60)
    print("\n📋 SUMMARY:")
    print(f"Backend URL: {BASE_URL}")
    print("Available Endpoints:")
    print("  • GET    /api/health           - Health check")
    print("  • GET    /api/books            - Get all books")
    print("  • GET    /api/categories       - Get book categories")
    print("  • POST   /api/register         - Register new user")
    print("  • POST   /api/login            - User login")
    print("  • GET    /api/me               - Get current user (JWT required)")
    print("  • GET    /api/cart             - Get cart items (JWT required)")
    print("  • POST   /api/cart             - Add to cart (JWT required)")
    print("  • POST   /api/orders           - Create order (JWT required)")
    print("  • GET    /api/orders           - Get orders (JWT required)")
    print("  • GET    /api/dashboard/stats  - Dashboard stats (Admin only)")
    print("\n🔐 Default Admin Credentials:")
    print("  Username: admin")
    print("  Password: Admin@123")

if __name__ == "__main__":
    print("⚠️  Make sure the Flask server is running on http://localhost:5000")
    input("Press Enter to start testing...")
    test_api()