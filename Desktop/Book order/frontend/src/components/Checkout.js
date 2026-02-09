import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCreditCard, FiLock, FiCheck, FiPackage, FiHome, FiUser } from 'react-icons/fi';
import { ordersAPI } from '../services/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Checkout = ({ cartItems, cartTotal, onOrderSuccess }) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    shippingAddress: '',
    city: '',
    postalCode: '',
    country: 'US',
    paymentMethod: 'credit_card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveInfo: false
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderStep, setOrderStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review

  const validateForm = () => {
    const newErrors = {};

    if (orderStep === 1) {
      if (!formData.shippingAddress.trim()) {
        newErrors.shippingAddress = 'Shipping address is required';
      }
      if (!formData.city.trim()) {
        newErrors.city = 'City is required';
      }
      if (!formData.postalCode.trim()) {
        newErrors.postalCode = 'Postal code is required';
      }
    }

    if (orderStep === 2 && formData.paymentMethod === 'credit_card') {
      if (!formData.cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
        newErrors.cardNumber = 'Please enter a valid 16-digit card number';
      }
      if (!formData.cardName.trim()) {
        newErrors.cardName = 'Cardholder name is required';
      }
      if (!formData.expiryDate.match(/^\d{2}\/\d{2}$/)) {
        newErrors.expiryDate = 'Please use MM/YY format';
      }
      if (!formData.cvv.match(/^\d{3,4}$/)) {
        newErrors.cvv = 'Please enter a valid CVV';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (orderStep < 3) {
      setOrderStep(orderStep + 1);
      return;
    }

    setIsProcessing(true);
    try {
      const orderData = {
        shipping_address: `${formData.shippingAddress}, ${formData.city}, ${formData.postalCode}, ${formData.country}`,
        payment_method: formData.paymentMethod
      };

      const response = await ordersAPI.createOrder(orderData);
      
      toast.success('Order placed successfully!');
      onOrderSuccess(response.data);
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to place order');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const renderStepIndicator = () => {
    const steps = [
      { number: 1, label: 'Shipping', icon: <FiHome /> },
      { number: 2, label: 'Payment', icon: <FiCreditCard /> },
      { number: 3, label: 'Review', icon: <FiCheck /> }
    ];

    return (
      <div className="step-indicator">
        {steps.map((step) => (
          <div key={step.number} className="step">
            <div className={`step-circle ${orderStep >= step.number ? 'active' : ''}`}>
              {orderStep > step.number ? <FiCheck /> : step.icon}
            </div>
            <span className="step-label">{step.label}</span>
            {step.number < steps.length && (
              <div className={`step-line ${orderStep > step.number ? 'active' : ''}`}></div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderShippingForm = () => (
    <motion.div 
      className="form-section"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      key="shipping"
    >
      <h3 className="section-title">
        <FiHome /> Shipping Information
      </h3>
      
      <div className="form-grid">
        <div className="form-group full-width">
          <label htmlFor="shippingAddress" className="form-label">
            Shipping Address
          </label>
          <input
            type="text"
            id="shippingAddress"
            name="shippingAddress"
            value={formData.shippingAddress}
            onChange={handleInputChange}
            className={`form-control ${errors.shippingAddress ? 'error' : ''}`}
            placeholder="123 Main St"
          />
          {errors.shippingAddress && (
            <span className="error-message">{errors.shippingAddress}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="city" className="form-label">City</label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            className={`form-control ${errors.city ? 'error' : ''}`}
            placeholder="New York"
          />
          {errors.city && (
            <span className="error-message">{errors.city}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="postalCode" className="form-label">Postal Code</label>
          <input
            type="text"
            id="postalCode"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleInputChange}
            className={`form-control ${errors.postalCode ? 'error' : ''}`}
            placeholder="10001"
          />
          {errors.postalCode && (
            <span className="error-message">{errors.postalCode}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="country" className="form-label">Country</label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            className="form-control"
          >
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="UK">United Kingdom</option>
            <option value="AU">Australia</option>
            <option value="IN">India</option>
          </select>
        </div>
      </div>
    </motion.div>
  );

  const renderPaymentForm = () => (
    <motion.div 
      className="form-section"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      key="payment"
    >
      <h3 className="section-title">
        <FiCreditCard /> Payment Method
      </h3>

      <div className="payment-methods">
        {['credit_card', 'paypal', 'apple_pay'].map((method) => (
          <label key={method} className="payment-method">
            <input
              type="radio"
              name="paymentMethod"
              value={method}
              checked={formData.paymentMethod === method}
              onChange={handleInputChange}
              className="payment-radio"
            />
            <div className="payment-method-content">
              <div className="payment-icon">
                {method === 'credit_card' && <FiCreditCard />}
                {method === 'paypal' && <span>PayPal</span>}
                {method === 'apple_pay' && <span>Apple Pay</span>}
              </div>
              <div className="payment-info">
                <span className="payment-name">
                  {method === 'credit_card' && 'Credit Card'}
                  {method === 'paypal' && 'PayPal'}
                  {method === 'apple_pay' && 'Apple Pay'}
                </span>
                <span className="payment-desc">
                  {method === 'credit_card' && 'Pay with your credit card'}
                  {method === 'paypal' && 'Fast and secure payment'}
                  {method === 'apple_pay' && 'Pay with Apple Wallet'}
                </span>
              </div>
            </div>
          </label>
        ))}
      </div>

      {formData.paymentMethod === 'credit_card' && (
        <div className="card-details">
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="cardNumber" className="form-label">
                Card Number
              </label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={(e) => {
                  e.target.value = formatCardNumber(e.target.value);
                  handleInputChange(e);
                }}
                className={`form-control ${errors.cardNumber ? 'error' : ''}`}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
              {errors.cardNumber && (
                <span className="error-message">{errors.cardNumber}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="cardName" className="form-label">
                Cardholder Name
              </label>
              <input
                type="text"
                id="cardName"
                name="cardName"
                value={formData.cardName}
                onChange={handleInputChange}
                className={`form-control ${errors.cardName ? 'error' : ''}`}
                placeholder="John Doe"
              />
              {errors.cardName && (
                <span className="error-message">{errors.cardName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="expiryDate" className="form-label">
                Expiry Date
              </label>
              <input
                type="text"
                id="expiryDate"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={(e) => {
                  e.target.value = formatExpiryDate(e.target.value);
                  handleInputChange(e);
                }}
                className={`form-control ${errors.expiryDate ? 'error' : ''}`}
                placeholder="MM/YY"
                maxLength="5"
              />
              {errors.expiryDate && (
                <span className="error-message">{errors.expiryDate}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="cvv" className="form-label">CVV</label>
              <input
                type="password"
                id="cvv"
                name="cvv"
                value={formData.cvv}
                onChange={handleInputChange}
                className={`form-control ${errors.cvv ? 'error' : ''}`}
                placeholder="123"
                maxLength="4"
              />
              {errors.cvv && (
                <span className="error-message">{errors.cvv}</span>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="form-group">
        <label className="checkbox-label save-info">
          <input
            type="checkbox"
            name="saveInfo"
            checked={formData.saveInfo}
            onChange={handleInputChange}
          />
          <span>Save payment information for future purchases</span>
        </label>
      </div>
    </motion.div>
  );

  const renderReview = () => (
    <motion.div 
      className="form-section"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      key="review"
    >
      <h3 className="section-title">
        <FiCheck /> Review Your Order
      </h3>

      <div className="order-summary-review">
        <div className="order-items">
          <h4>Order Items ({cartItems.length})</h4>
          {cartItems.map((item) => (
            <div key={item.id} className="order-item-review">
              <div className="item-info">
                <span className="item-title">{item.title}</span>
                <span className="item-quantity">Qty: {item.quantity}</span>
              </div>
              <span className="item-price">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="shipping-review">
          <h4>Shipping Information</h4>
          <p>{formData.shippingAddress}</p>
          <p>{formData.city}, {formData.postalCode}, {formData.country}</p>
        </div>

        <div className="payment-review">
          <h4>Payment Method</h4>
          <p>
            {formData.paymentMethod === 'credit_card' && 'Credit Card ending in ' + formData.cardNumber.slice(-4)}
            {formData.paymentMethod === 'paypal' && 'PayPal'}
            {formData.paymentMethod === 'apple_pay' && 'Apple Pay'}
          </p>
        </div>

        <div className="total-review">
          <h4>Total Amount</h4>
          <div className="total-amount-review">
            <span>Subtotal:</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="total-amount-review">
            <span>Shipping:</span>
            <span>{cartTotal > 50 ? 'FREE' : '$5.99'}</span>
          </div>
          <div className="total-amount-review">
            <span>Tax (8%):</span>
            <span>${(cartTotal * 0.08).toFixed(2)}</span>
          </div>
          <div className="total-amount-review grand-total">
            <span>Grand Total:</span>
            <span>
              ${(cartTotal + (cartTotal > 50 ? 0 : 5.99) + (cartTotal * 0.08)).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <p className="subtitle">Complete your purchase in a few simple steps</p>
      </div>

      {renderStepIndicator()}

      <form onSubmit={handleSubmit} className="checkout-form card-blush">
        {orderStep === 1 && renderShippingForm()}
        {orderStep === 2 && renderPaymentForm()}
        {orderStep === 3 && renderReview()}

        <div className="form-actions">
          {orderStep > 1 && (
            <button
              type="button"
              className="btn-outline-blush"
              onClick={() => setOrderStep(orderStep - 1)}
              disabled={isProcessing}
            >
              Back
            </button>
          )}
          
          <button
            type="submit"
            className="btn-blush"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <div className="spinner-small"></div>
                Processing...
              </>
            ) : orderStep === 3 ? (
              <>
                <FiLock />
                Place Order
              </>
            ) : (
              'Continue'
            )}
          </button>
        </div>
      </form>

      <div className="security-notice">
        <FiLock className="lock-icon" />
        <div className="security-text">
          <strong>Secure Checkout</strong>
          <p>Your payment information is encrypted and secure</p>
        </div>
      </div>

      <style jsx>{`
        .checkout-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 30px 20px;
        }

        .checkout-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .checkout-header h1 {
          font-size: 2.5rem;
          color: var(--dark-color);
          margin-bottom: 10px;
        }

        .subtitle {
          color: var(--medium-gray);
          font-size: 1.1rem;
        }

        .step-indicator {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          position: relative;
        }

        .step {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .step-circle {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--light-gray);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          color: var(--medium-gray);
          margin-bottom: 10px;
          transition: all var(--transition-normal);
        }

        .step-circle.active {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          transform: scale(1.1);
          box-shadow: 0 5px 15px rgba(67, 97, 238, 0.3);
        }

        .step-label {
          font-size: 14px;
          font-weight: 500;
          color: var(--dark-gray);
          transition: color var(--transition-normal);
        }

        .step-circle.active + .step-label {
          color: var(--primary-color);
          font-weight: 600;
        }

        .step-line {
          position: absolute;
          top: 25px;
          left: 75px;
          right: -75px;
          height: 2px;
          background: var(--light-gray);
          z-index: 0;
        }

        .step-line.active {
          background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
        }

        .checkout-form {
          padding: 30px;
          margin-bottom: 30px;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.3rem;
          margin-bottom: 25px;
          color: var(--dark-color);
        }

        .form-section {
          margin-bottom: 30px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .full-width {
          grid-column: 1 / -1;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
        }

        .payment-methods {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-bottom: 25px;
        }

        .payment-method {
          cursor: pointer;
        }

        .payment-radio {
          display: none;
        }

        .payment-method-content {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .payment-radio:checked + .payment-method-content {
          border-color: var(--primary-color);
          background: rgba(67, 97, 238, 0.05);
          box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.1);
        }

        .payment-icon {
          width: 40px;
          height: 40px;
          background: var(--light-gray);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          color: var(--dark-gray);
        }

        .payment-info {
          display: flex;
          flex-direction: column;
        }

        .payment-name {
          font-weight: 600;
          color: var(--dark-color);
        }

        .payment-desc {
          font-size: 14px;
          color: var(--medium-gray);
        }

        .card-details {
          margin: 25px 0;
          padding: 25px;
          background: rgba(67, 97, 238, 0.05);
          border-radius: var(--radius-md);
        }

        .checkbox-label.save-info {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: var(--dark-gray);
          cursor: pointer;
        }

        .order-summary-review {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .order-items,
        .shipping-review,
        .payment-review,
        .total-review {
          padding: 20px;
          background: rgba(67, 97, 238, 0.05);
          border-radius: var(--radius-md);
        }

        .order-items h4,
        .shipping-review h4,
        .payment-review h4,
        .total-review h4 {
          margin-bottom: 15px;
          color: var(--dark-color);
          font-size: 1.1rem;
        }

        .order-item-review {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid var(--light-gray);
        }

        .order-item-review:last-child {
          border-bottom: none;
        }

        .item-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .item-title {
          font-weight: 500;
          color: var(--dark-color);
        }

        .item-quantity {
          font-size: 14px;
          color: var(--medium-gray);
        }

        .item-price {
          font-weight: 600;
          color: var(--primary-color);
        }

        .shipping-review p,
        .payment-review p {
          color: var(--dark-gray);
          margin: 5px 0;
        }

        .total-amount-review {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid var(--light-gray);
        }

        .total-amount-review:last-child {
          border-bottom: none;
        }

        .grand-total {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--primary-color);
          margin-top: 10px;
          padding-top: 10px;
          border-top: 2px solid var(--light-gray);
        }

        .form-actions {
          display: flex;
          justify-content: space-between;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid var(--light-gray);
        }

        .security-notice {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          padding: 20px;
          background: rgba(76, 201, 240, 0.1);
          border-radius: var(--radius-md);
          border: 1px solid rgba(76, 201, 240, 0.3);
        }

        .lock-icon {
          font-size: 1.5rem;
          color: var(--success-color);
        }

        .security-text {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .security-text strong {
          color: var(--dark-color);
        }

        .security-text p {
          font-size: 14px;
          color: var(--medium-gray);
          margin: 0;
        }

        .spinner-small {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-right: 10px;
        }

        @media (max-width: 768px) {
          .step-indicator {
            flex-direction: column;
            gap: 30px;
          }

          .step-line {
            display: none;
          }

          .step-circle {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }

          .checkout-form {
            padding: 20px;
          }

          .form-actions {
            flex-direction: column;
            gap: 15px;
          }

          .form-actions button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Checkout;