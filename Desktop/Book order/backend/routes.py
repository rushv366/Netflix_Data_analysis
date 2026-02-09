from flask import jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Book, Cart, Order, OrderItem, User
from datetime import datetime
import uuid

# Books Routes
def get_books():
    try:
        category = request.args.get('category')
        search = request.args.get('search')
        
        query = Book.query
        
        if category:
            query = query.filter_by(category=category)
        
        if search:
            query = query.filter(
                (Book.title.ilike(f'%{search}%')) | 
                (Book.author.ilike(f'%{search}%'))
            )
        
        books = query.all()
        return jsonify([{
            'id': book.id,
            'title': book.title,
            'author': book.author,
            'isbn': book.isbn,
            'description': book.description,
            'price': book.price,
            'stock': book.stock,
            'category': book.category,
            'cover_image': book.cover_image,
            'rating': book.rating,
            'published_date': str(book.published_date) if book.published_date else None
        } for book in books]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@jwt_required()
def create_book():
    current_user = get_jwt_identity()
    if current_user['role'] != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403
    
    data = request.get_json()
    
    # Validation
    required_fields = ['title', 'author', 'price']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400
    
    book = Book(
        title=data['title'],
        author=data['author'],
        isbn=data.get('isbn'),
        description=data.get('description', ''),
        price=float(data['price']),
        stock=int(data.get('stock', 0)),
        category=data.get('category'),
        cover_image=data.get('cover_image', 'https://via.placeholder.com/150x200?text=Book+Cover'),
        rating=float(data.get('rating', 0.0)),
        published_date=datetime.strptime(data['published_date'], '%Y-%m-%d').date() if data.get('published_date') else None
    )
    
    try:
        db.session.add(book)
        db.session.commit()
        return jsonify({'message': 'Book created successfully', 'book_id': book.id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@jwt_required()
def update_book(book_id):
    current_user = get_jwt_identity()
    if current_user['role'] != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403
    
    book = Book.query.get(book_id)
    if not book:
        return jsonify({'error': 'Book not found'}), 404
    
    data = request.get_json()
    
    # Update fields
    if 'title' in data:
        book.title = data['title']
    if 'author' in data:
        book.author = data['author']
    if 'price' in data:
        book.price = float(data['price'])
    if 'stock' in data:
        book.stock = int(data['stock'])
    if 'description' in data:
        book.description = data['description']
    if 'category' in data:
        book.category = data['category']
    if 'rating' in data:
        book.rating = float(data['rating'])
    
    try:
        db.session.commit()
        return jsonify({'message': 'Book updated successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@jwt_required()
def delete_book(book_id):
    current_user = get_jwt_identity()
    if current_user['role'] != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403
    
    book = Book.query.get(book_id)
    if not book:
        return jsonify({'error': 'Book not found'}), 404
    
    try:
        db.session.delete(book)
        db.session.commit()
        return jsonify({'message': 'Book deleted successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

# Cart Routes
@jwt_required()
def get_cart():
    current_user = get_jwt_identity()
    
    cart_items = Cart.query.filter_by(user_id=current_user['id']).all()
    
    cart_data = []
    total = 0
    
    for item in cart_items:
        book = Book.query.get(item.book_id)
        if book:
            item_total = book.price * item.quantity
            total += item_total
            cart_data.append({
                'cart_id': item.id,
                'book_id': book.id,
                'title': book.title,
                'author': book.author,
                'price': book.price,
                'quantity': item.quantity,
                'item_total': item_total,
                'cover_image': book.cover_image,
                'stock': book.stock
            })
    
    return jsonify({
        'items': cart_data,
        'total': total,
        'count': len(cart_data)
    }), 200

@jwt_required()
def add_to_cart():
    current_user = get_jwt_identity()
    data = request.get_json()
    
    book_id = data.get('book_id')
    quantity = int(data.get('quantity', 1))
    
    if not book_id:
        return jsonify({'error': 'Book ID is required'}), 400
    
    book = Book.query.get(book_id)
    if not book:
        return jsonify({'error': 'Book not found'}), 404
    
    if quantity > book.stock:
        return jsonify({'error': 'Not enough stock available'}), 400
    
    # Check if item already in cart
    cart_item = Cart.query.filter_by(
        user_id=current_user['id'],
        book_id=book_id
    ).first()
    
    if cart_item:
        cart_item.quantity += quantity
    else:
        cart_item = Cart(
            user_id=current_user['id'],
            book_id=book_id,
            quantity=quantity
        )
        db.session.add(cart_item)
    
    try:
        db.session.commit()
        return jsonify({'message': 'Item added to cart successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@jwt_required()
def remove_from_cart(cart_item_id):
    current_user = get_jwt_identity()
    
    cart_item = Cart.query.get(cart_item_id)
    if not cart_item or cart_item.user_id != current_user['id']:
        return jsonify({'error': 'Cart item not found'}), 404
    
    try:
        db.session.delete(cart_item)
        db.session.commit()
        return jsonify({'message': 'Item removed from cart'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@jwt_required()
def update_cart_quantity(cart_item_id):
    current_user = get_jwt_identity()
    data = request.get_json()
    
    quantity = int(data.get('quantity', 1))
    
    cart_item = Cart.query.get(cart_item_id)
    if not cart_item or cart_item.user_id != current_user['id']:
        return jsonify({'error': 'Cart item not found'}), 404
    
    book = Book.query.get(cart_item.book_id)
    if quantity > book.stock:
        return jsonify({'error': 'Not enough stock available'}), 400
    
    cart_item.quantity = quantity
    
    try:
        db.session.commit()
        return jsonify({'message': 'Cart updated successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

# Order Routes
@jwt_required()
def create_order():
    current_user = get_jwt_identity()
    data = request.get_json()
    
    # Get cart items
    cart_items = Cart.query.filter_by(user_id=current_user['id']).all()
    
    if not cart_items:
        return jsonify({'error': 'Cart is empty'}), 400
    
    # Calculate total and check stock
    total = 0
    order_items_data = []
    
    for cart_item in cart_items:
        book = Book.query.get(cart_item.book_id)
        if not book or cart_item.quantity > book.stock:
            return jsonify({'error': f'Insufficient stock for {book.title}'}), 400
        
        item_total = book.price * cart_item.quantity
        total += item_total
        
        order_items_data.append({
            'book': book,
            'quantity': cart_item.quantity,
            'price': book.price
        })
    
    # Create order
    order = Order(
        user_id=current_user['id'],
        order_number=f'ORD-{uuid.uuid4().hex[:8].upper()}',
        total_amount=total,
        shipping_address=data.get('shipping_address', ''),
        payment_method=data.get('payment_method', 'credit_card'),
        status='processing'
    )
    
    try:
        db.session.add(order)
        db.session.flush()  # Get order ID
        
        # Create order items and update stock
        for item_data in order_items_data:
            order_item = OrderItem(
                order_id=order.id,
                book_id=item_data['book'].id,
                quantity=item_data['quantity'],
                price=item_data['price']
            )
            db.session.add(order_item)
            
            # Update book stock
            item_data['book'].stock -= item_data['quantity']
        
        # Clear cart
        Cart.query.filter_by(user_id=current_user['id']).delete()
        
        db.session.commit()
        
        return jsonify({
            'message': 'Order created successfully',
            'order_number': order.order_number,
            'total': total,
            'order_id': order.id
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@jwt_required()
def get_orders():
    current_user = get_jwt_identity()
    
    if current_user['role'] == 'admin':
        orders = Order.query.all()
    else:
        orders = Order.query.filter_by(user_id=current_user['id']).all()
    
    orders_data = []
    for order in orders:
        orders_data.append({
            'id': order.id,
            'order_number': order.order_number,
            'total_amount': order.total_amount,
            'status': order.status,
            'created_at': order.created_at.isoformat(),
            'item_count': len(order.items),
            'user': order.user.username if order.user else 'Unknown'
        })
    
    return jsonify(orders_data), 200

# Dashboard Stats
@jwt_required()
def get_dashboard_stats():
    current_user = get_jwt_identity()
    
    if current_user['role'] != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403
    
    total_books = Book.query.count()
    total_users = User.query.count()
    total_orders = Order.query.count()
    total_revenue = db.session.query(db.func.sum(Order.total_amount)).scalar() or 0
    
    # Recent orders
    recent_orders = Order.query.order_by(Order.created_at.desc()).limit(5).all()
    
    # Low stock books
    low_stock_books = Book.query.filter(Book.stock < 10).limit(5).all()
    
    return jsonify({
        'total_books': total_books,
        'total_users': total_users,
        'total_orders': total_orders,
        'total_revenue': total_revenue,
        'recent_orders': [{
            'order_number': order.order_number,
            'total': order.total_amount,
            'status': order.status,
            'date': order.created_at.strftime('%Y-%m-%d')
        } for order in recent_orders],
        'low_stock_books': [{
            'title': book.title,
            'stock': book.stock,
            'price': book.price
        } for book in low_stock_books]
    }), 200

# Categories
def get_categories():
    categories = db.session.query(Book.category).distinct().all()
    return jsonify([cat[0] for cat in categories if cat[0]]), 200

# Users Management (Admin only)
@jwt_required()
def get_users():
    current_user = get_jwt_identity()
    if current_user['role'] != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403
    
    users = User.query.all()
    return jsonify([{
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'role': user.role,
        'created_at': user.created_at.isoformat()
    } for user in users]), 200