import React, { useState, useEffect } from 'react';
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiArrowRight } from 'react-icons/fi';
import { cartAPI } from '../services/api';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';

const ShoppingCart = ({ onCheckout }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingItem, setUpdatingItem] = useState(null);

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const response = await cartAPI.getCart();
      setCartItems(response.data.items || []);
    } catch (error) {
      toast.error('Failed to load cart items');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;

    setUpdatingItem(itemId);
    try {
      await cartAPI.updateQuantity(itemId, newQuantity);
      setCartItems(items =>
        items.map(item =>
          item.cart_id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
      toast.success('Cart updated');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update quantity');
    } finally {
      setUpdatingItem(null);
    }
  };

  const removeItem = async (itemId) => {
    try {
      await cartAPI.removeFromCart(itemId);
      setCartItems(items => items.filter(item => item.cart_id !== itemId));
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total };
  };

  if (loading) {
    return (
      <div className="cart-loading">
        <div className="spinner"></div>
        <p>Loading your cart...</p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-content">
          <FiShoppingCart className="empty-cart-icon" />
          <h3>Your cart is empty</h3>
          <p>Add some books to get started!</p>
        </div>
      </div>
    );
  }

  const { subtotal, shipping, tax, total } = calculateTotals();

  return (
    <div className="shopping-cart">
      <div className="cart-header">
        <h2 className="cart-title">
          <FiShoppingCart />
          Shopping Cart ({cartItems.length} items)
        </h2>
      </div>

      <div className="cart-content">
        {/* Cart Items */}
        <div className="cart-items-section">
          <div className="cart-items">
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.cart_id}
                  className="cart-item card-blush"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Book Image */}
                  <div className="cart-item-image">
                    <img 
                      src={item.cover_image} 
                      alt={item.title}
                      loading="lazy"
                    />
                  </div>

                  {/* Book Info */}
                  <div className="cart-item-info">
                    <h4 className="cart-item-title">{item.title}</h4>
                    <p className="cart-item-author">by {item.author}</p>
                    <div className="cart-item-price">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="cart-item-quantity">
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}
                      disabled={item.quantity <= 1 || updatingItem === item.cart_id}
                    >
                      <FiMinus />
                    </button>
                    <span className="quantity-display">
                      {updatingItem === item.cart_id ? (
                        <div className="mini-spinner"></div>
                      ) : (
                        item.quantity
                      )}
                    </span>
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock || updatingItem === item.cart_id}
                    >
                      <FiPlus />
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="cart-item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove Button */}
                  <button 
                    className="remove-item-btn"
                    onClick={() => removeItem(item.cart_id)}
                    aria-label="Remove item"
                  >
                    <FiTrash2 />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary-section">
          <div className="order-summary card-blush">
            <h3 className="summary-title">Order Summary</h3>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span className="total-amount">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="summary-actions">
              <button className="btn-blush checkout-btn" onClick={onCheckout}>
                Proceed to Checkout
                <FiArrowRight />
              </button>
              <p className="security-note">
                <span className="secure-badge">🔒 Secure</span>
                Your payment information is encrypted
              </p>
            </div>

            {/* Promo Code */}
            <div className="promo-section">
              <h4>Have a promo code?</h4>
              <div className="promo-input-group">
                <input 
                  type="text" 
                  placeholder="Enter promo code"
                  className="promo-input"
                />
                <button className="promo-btn">Apply</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .shopping-cart {
          padding: 20px 0;
        }

        .cart-header {
          margin-bottom: 30px;
        }

        .cart-title {
          display: flex;
          align-items: center;
          gap: 15px;
          font-size: 2rem;
          color: var(--dark-color);
        }

        .cart-content {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 30px;
        }

        @media (max-width: 1024px) {
          .cart-content {
            grid-template-columns: 1fr;
          }
        }

        .cart-items-section {
          animation: slideInLeft 0.5s ease-out;
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cart-item {
          display: grid;
          grid-template-columns: 100px 1fr auto auto auto;
          align-items: center;
          gap: 20px;
          padding: 20px;
          transition: all var(--transition-normal);
        }

        @media (max-width: 768px) {
          .cart-item {
            grid-template-columns: 80px 1fr;
            grid-template-rows: auto auto;
            gap: 15px;
          }

          .cart-item-quantity,
          .cart-item-total,
          .remove-item-btn {
            grid-column: 2;
            justify-self: start;
          }
        }

        .cart-item-image {
          width: 100px;
          height: 140px;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
        }

        .cart-item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-normal);
        }

        .cart-item:hover .cart-item-image img {
          transform: scale(1.05);
        }

        .cart-item-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cart-item-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--dark-color);
          margin: 0;
          line-height: 1.3;
        }

        .cart-item-author {
          color: var(--medium-gray);
          font-size: 14px;
          margin: 0;
        }

        .cart-item-price {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--primary-color);
        }

        .cart-item-quantity {
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          border-radius: var(--radius-md);
          padding: 5px;
          border: 2px solid var(--light-gray);
        }

        .quantity-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border: none;
          background: transparent;
          color: var(--primary-color);
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all var(--transition-normal);
        }

        .quantity-btn:hover:not(:disabled) {
          background: rgba(67, 97, 238, 0.1);
        }

        .quantity-btn:disabled {
          color: var(--light-gray);
          cursor: not-allowed;
        }

        .quantity-display {
          font-weight: 600;
          min-width: 30px;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mini-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(67, 97, 238, 0.2);
          border-top-color: var(--primary-color);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .cart-item-total {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--dark-color);
          min-width: 100px;
          text-align: right;
        }

        .remove-item-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: none;
          background: transparent;
          color: var(--danger-color);
          cursor: pointer;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .remove-item-btn:hover {
          background: rgba(249, 65, 68, 0.1);
          transform: scale(1.1);
        }

        .order-summary-section {
          animation: slideInRight 0.5s ease-out 0.2s both;
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .order-summary {
          position: sticky;
          top: 100px;
          padding: 25px;
        }

        .summary-title {
          font-size: 1.5rem;
          margin-bottom: 25px;
          color: var(--dark-color);
          text-align: center;
        }

        .summary-details {
          margin-bottom: 30px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 16px;
          color: var(--dark-gray);
        }

        .summary-row.total {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--dark-color);
          margin-top: 10px;
          padding-top: 10px;
          border-top: 2px solid var(--light-gray);
        }

        .total-amount {
          color: var(--primary-color);
        }

        .summary-divider {
          height: 1px;
          background: var(--light-gray);
          margin: 20px 0;
        }

        .summary-actions {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .checkout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .security-note {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          color: var(--medium-gray);
          text-align: center;
          justify-content: center;
        }

        .secure-badge {
          background: var(--success-color);
          color: white;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 10px;
        }

        .promo-section {
          margin-top: 25px;
          padding-top: 25px;
          border-top: 1px solid var(--light-gray);
        }

        .promo-section h4 {
          font-size: 1rem;
          margin-bottom: 15px;
          color: var(--dark-gray);
        }

        .promo-input-group {
          display: flex;
          gap: 10px;
        }

        .promo-input {
          flex: 1;
          padding: 10px 15px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          font-size: 14px;
          transition: all var(--transition-normal);
        }

        .promo-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        .promo-btn {
          padding: 10px 20px;
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          font-weight: 500;
          transition: all var(--transition-normal);
          white-space: nowrap;
        }

        .promo-btn:hover {
          background: var(--primary-light);
          transform: translateY(-2px);
        }

        .cart-loading, .empty-cart {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 400px;
          text-align: center;
        }

        .empty-cart-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          max-width: 400px;
        }

        .empty-cart-icon {
          font-size: 4rem;
          color: var(--light-gray);
        }

        .empty-cart-content h3 {
          font-size: 1.8rem;
          color: var(--dark-gray);
        }

        .empty-cart-content p {
          color: var(--medium-gray);
        }

        @media (max-width: 480px) {
          .cart-item {
            padding: 15px;
          }

          .cart-item-image {
            width: 70px;
            height: 100px;
          }

          .order-summary {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default ShoppingCart;