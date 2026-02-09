import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ShoppingCart from '../components/ShoppingCart';
import Checkout from '../components/Checkout';
import { cartAPI, ordersAPI } from '../services/api';
import { useAuth } from '../services/auth';
import { FiShoppingCart, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [user, navigate]);

  const fetchCart = async () => {
    try {
      const response = await cartAPI.getCart();
      setCartItems(response.data.items || []);
      setCartTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setShowCheckout(true);
  };

  const handleOrderSuccess = (orderData) => {
    setOrderDetails(orderData);
    setOrderComplete(true);
    setCartItems([]);
    setCartTotal(0);
  };

  const handleContinueShopping = () => {
    navigate('/books');
  };

  const handleViewOrders = () => {
    navigate('/orders');
  };

  if (loading) {
    return (
      <div className="loading-page">
        <div className="spinner"></div>
        <p>Loading your cart...</p>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="order-complete-page">
        <div className="container">
          <div className="order-success card-blush">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <FiCheckCircle className="success-icon" />
            </motion.div>
            
            <h1>Order Confirmed!</h1>
            <p className="order-number">
              Your order number is: <strong>{orderDetails?.order_number}</strong>
            </p>
            <p className="confirmation-message">
              Thank you for your purchase! You'll receive a confirmation email shortly.
            </p>
            
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Items:</span>
                  <span>{cartItems.length} items</span>
                </div>
                <div className="summary-row">
                  <span>Total:</span>
                  <span>${orderDetails?.total?.toFixed(2) || '0.00'}</span>
                </div>
                <div className="summary-row">
                  <span>Status:</span>
                  <span className="status processing">Processing</span>
                </div>
              </div>
            </div>
            
            <div className="action-buttons">
              <button onClick={handleViewOrders} className="btn-blush">
                View My Orders
              </button>
              <button onClick={handleContinueShopping} className="btn-outline-blush">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        {showCheckout ? (
          <>
            <div className="page-header">
              <button 
                className="back-btn"
                onClick={() => setShowCheckout(false)}
              >
                <FiArrowLeft /> Back to Cart
              </button>
              <h1>Checkout</h1>
            </div>
            <Checkout
              cartItems={cartItems}
              cartTotal={cartTotal}
              onOrderSuccess={handleOrderSuccess}
            />
          </>
        ) : (
          <>
            <div className="page-header">
              <h1 className="page-title">
                <FiShoppingCart /> Shopping Cart
              </h1>
              {cartItems.length > 0 && (
                <div className="cart-summary">
                  <span className="item-count">{cartItems.length} items</span>
                  <span className="total-amount">Total: ${cartTotal.toFixed(2)}</span>
                </div>
              )}
            </div>
            
            <ShoppingCart
              cartItems={cartItems}
              cartTotal={cartTotal}
              onCheckout={handleCheckout}
              onUpdateCart={fetchCart}
            />
          </>
        )}
      </div>

      <style jsx>{`
        .cart-page {
          padding: 40px 0 80px;
          min-height: 70vh;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          border: none;
          color: var(--primary-color);
          font-weight: 500;
          cursor: pointer;
          padding: 10px 15px;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .back-btn:hover {
          background: rgba(67, 97, 238, 0.1);
        }

        .page-title {
          display: flex;
          align-items: center;
          gap: 15px;
          font-size: 2.5rem;
          color: var(--dark-color);
          margin: 0;
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }
        }

        .cart-summary {
          display: flex;
          align-items: center;
          gap: 30px;
          background: white;
          padding: 15px 25px;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .item-count {
          font-weight: 500;
          color: var(--dark-gray);
        }

        .total-amount {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .loading-page {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 500px;
          gap: 20px;
        }

        .order-complete-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
          padding: 40px 20px;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }

        .order-success {
          max-width: 600px;
          margin: 0 auto;
          padding: 60px 40px;
          text-align: center;
          background: white;
        }

        @media (max-width: 768px) {
          .order-success {
            padding: 40px 20px;
          }
        }

        .success-icon {
          font-size: 5rem;
          color: var(--success-color);
          margin-bottom: 30px;
        }

        .order-success h1 {
          font-size: 2.5rem;
          color: var(--dark-color);
          margin-bottom: 15px;
        }

        .order-number {
          font-size: 1.2rem;
          color: var(--medium-gray);
          margin-bottom: 20px;
          padding: 15px;
          background: rgba(76, 201, 240, 0.1);
          border-radius: var(--radius-md);
        }

        .confirmation-message {
          font-size: 1.1rem;
          color: var(--dark-gray);
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .order-summary {
          background: rgba(67, 97, 238, 0.05);
          border-radius: var(--radius-lg);
          padding: 30px;
          margin-bottom: 40px;
          text-align: left;
        }

        .order-summary h3 {
          font-size: 1.3rem;
          color: var(--dark-color);
          margin-bottom: 20px;
          text-align: center;
        }

        .summary-details {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .summary-row:last-child {
          border-bottom: none;
        }

        .status {
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
        }

        .status.processing {
          background: #fff3cd;
          color: #856404;
        }

        .action-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 480px) {
          .action-buttons {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
    </div>
  );
};

export default CartPage;