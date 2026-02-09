#!/usr/bin/env python3
"""
Setup script for Bookstore Backend
"""

import os
import sys
import subprocess

def run_command(command, description):
    print(f"\n📦 {description}...")
    try:
        subprocess.run(command, shell=True, check=True)
        print(f"✅ {description} completed successfully!")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} failed with error: {e}")
        return False

def setup_backend():
    print("=" * 60)
    print("BOOKSTORE MANAGEMENT SYSTEM - BACKEND SETUP")
    print("=" * 60)
    
    # Check Python version
    print("\n🐍 Checking Python version...")
    python_version = sys.version_info
    if python_version.major < 3 or (python_version.major == 3 and python_version.minor < 8):
        print(f"❌ Python 3.8+ is required. You have {python_version.major}.{python_version.minor}")
        return False
    print(f"✅ Python {python_version.major}.{python_version.minor}.{python_version.micro} detected")
    
    # Create virtual environment
    if not os.path.exists("venv"):
        if not run_command("python -m venv venv", "Creating virtual environment"):
            return False
    else:
        print("✅ Virtual environment already exists")
    
    # Activate virtual environment and install packages
    print("\n🔧 Installing dependencies...")
    
    # Determine activation command based on OS
    if os.name == 'nt':  # Windows
        activate_cmd = "venv\\Scripts\\activate && "
        pip_cmd = "venv\\Scripts\\pip"
    else:  # Unix/Linux/Mac
        activate_cmd = "source venv/bin/activate && "
        pip_cmd = "venv/bin/pip"
    
    # Install requirements
    if not run_command(f"{pip_cmd} install -r requirements.txt", "Installing Python packages"):
        return False
    
    # Create necessary directories
    print("\n📁 Creating directories...")
    os.makedirs("data", exist_ok=True)
    
    # Create .env file if it doesn't exist
    if not os.path.exists(".env"):
        print("\n⚙️  Creating .env file...")
        with open(".env", "w") as f:
            f.write("""FLASK_ENV=development
JWT_SECRET_KEY=your-super-secret-jwt-key-change-this-in-production
DATABASE_URL=sqlite:///data/bookstore.db
""")
        print("✅ .env file created")
    else:
        print("✅ .env file already exists")
    
    # Test database connection
    print("\n💾 Testing database setup...")
    try:
        # Import after packages are installed
        from app import app, db
        from models import User, Book
        
        with app.app_context():
            # Create all tables
            db.create_all()
            print("✅ Database tables created successfully!")
            
            # Check if admin exists
            admin = User.query.filter_by(username='admin').first()
            if admin:
                print("✅ Admin user exists")
            else:
                print("⚠️  Admin user not found (will be created on server start)")
            
            # Check if books exist
            book_count = Book.query.count()
            print(f"✅ Found {book_count} books in database")
            
    except Exception as e:
        print(f"❌ Database setup error: {e}")
        return False
    
    print("\n" + "=" * 60)
    print("✅ SETUP COMPLETED SUCCESSFULLY!")
    print("=" * 60)
    print("\n📋 NEXT STEPS:")
    print("1. Start the server:")
    print("   python app.py")
    print("\n2. Test the API:")
    print("   python test_api.py")
    print("\n3. Access endpoints:")
    print("   • http://localhost:5000/api/health")
    print("   • http://localhost:5000/api/books")
    print("\n🔐 Default Admin Login:")
    print("   Username: admin")
    print("   Password: Admin@123")
    print("\n🎉 Your backend is ready!")
    
    return True

if __name__ == "__main__":
    success = setup_backend()
    sys.exit(0 if success else 1)