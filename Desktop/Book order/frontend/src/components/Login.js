import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../services/auth';
import { FiLogIn, FiMail, FiLock, FiEye, FiEyeOff, FiBook } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    const result = await login(formData.username, formData.password);
    
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setErrors({ form: result.error });
    }
    
    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const demoLogin = async (role = 'customer') => {
    setIsSubmitting(true);
    const credentials = role === 'admin' 
      ? { username: 'admin', password: 'Admin@123' }
      : { username: 'demo', password: 'Demo@123' };
    
    const result = await login(credentials.username, credentials.password);
    
    if (result.success) {
      navigate(from, { replace: true });
    }
    
    setIsSubmitting(false);
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <motion.div 
          className="auth-card card-blush"
          variants={formVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="auth-header">
            <FiBook className="auth-logo" />
            <h1 className="auth-title">Welcome Back to BookSage</h1>
            <p className="auth-subtitle">Sign in to your account to continue</p>
          </div>

          {/* Demo Credentials Banner */}
          <div className="demo-banner">
            <h4>Demo Credentials:</h4>
            <div className="demo-credentials">
              <button 
                className="demo-btn admin-btn"
                onClick={() => demoLogin('admin')}
                disabled={isSubmitting}
              >
                Admin Login
              </button>
              <button 
                className="demo-btn customer-btn"
                onClick={() => demoLogin('customer')}
                disabled={isSubmitting}
              >
                Customer Login
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="auth-form">
            {errors.form && (
              <div className="form-error">
                {errors.form}
              </div>
            )}

            {/* Username Field */}
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                <FiMail className="input-icon" />
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`form-control ${errors.username ? 'error' : ''}`}
                placeholder="Enter your username"
                disabled={isSubmitting}
              />
              {errors.username && (
                <span className="error-message">{errors.username}</span>
              )}
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <FiLock className="input-icon" />
                Password
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`form-control ${errors.password ? 'error' : ''}`}
                  placeholder="Enter your password"
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isSubmitting}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.password && (
                <span className="error-message">{errors.password}</span>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-password">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-blush auth-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="spinner-small"></div>
                  Signing in...
                </>
              ) : (
                <>
                  <FiLogIn />
                  Sign In
                </>
              )}
            </button>

            {/* Divider */}
            <div className="divider">
              <span>or continue with</span>
            </div>

            {/* Social Login */}
            <div className="social-login">
              <button type="button" className="social-btn google-btn" disabled={isSubmitting}>
                <img src="https://www.google.com/favicon.ico" alt="Google" />
                Google
              </button>
              <button type="button" className="social-btn github-btn" disabled={isSubmitting}>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path fill="currentColor" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">
                Sign up here
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Benefits Sidebar */}
        <motion.div 
          className="auth-sidebar"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="sidebar-content">
            <h2 className="sidebar-title">Why Join BookSage?</h2>
            <ul className="benefits-list">
              <li className="benefit-item">
                <div className="benefit-icon">📚</div>
                <div>
                  <h4>Access to 10,000+ Books</h4>
                  <p>From classics to new releases</p>
                </div>
              </li>
              <li className="benefit-item">
                <div className="benefit-icon">🛒</div>
                <div>
                  <h4>Personalized Shopping Cart</h4>
                  <p>Save books for later purchase</p>
                </div>
              </li>
              <li className="benefit-item">
                <div className="benefit-icon">⚡</div>
                <div>
                  <h4>Fast & Secure Checkout</h4>
                  <p>Multiple payment options</p>
                </div>
              </li>
              <li className="benefit-item">
                <div className="benefit-icon">🎁</div>
                <div>
                  <h4>Exclusive Member Deals</h4>
                  <p>Special discounts and offers</p>
                </div>
              </li>
            </ul>
            <div className="sidebar-stats">
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Happy Readers</span>
              </div>
              <div className="stat">
                <span className="stat-number">4.8</span>
                <span className="stat-label">Average Rating</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .auth-page {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 20px;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }

        .auth-container {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 40px;
          max-width: 1000px;
          width: 100%;
        }

        @media (max-width: 900px) {
          .auth-container {
            grid-template-columns: 1fr;
          }
        }

        .auth-card {
          padding: 40px;
          background: white;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .auth-logo {
          font-size: 3rem;
          color: var(--primary-color);
          margin-bottom: 20px;
        }

        .auth-title {
          font-size: 2rem;
          color: var(--dark-color);
          margin-bottom: 10px;
          font-family: var(--font-secondary);
        }

        .auth-subtitle {
          color: var(--medium-gray);
          font-size: 1.1rem;
        }

        .demo-banner {
          background: linear-gradient(135deg, rgba(67, 97, 238, 0.1), rgba(72, 149, 239, 0.1));
          border-radius: var(--radius-md);
          padding: 15px;
          margin-bottom: 25px;
          text-align: center;
        }

        .demo-banner h4 {
          margin-bottom: 10px;
          color: var(--primary-color);
          font-size: 1rem;
        }

        .demo-credentials {
          display: flex;
          gap: 10px;
          justify-content: center;
        }

        .demo-btn {
          padding: 8px 16px;
          border: none;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
          flex: 1;
          max-width: 150px;
        }

        .admin-btn {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
        }

        .customer-btn {
          background: linear-gradient(135deg, var(--success-color), #3a0ca3);
          color: white;
        }

        .demo-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .demo-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .auth-form {
          margin-bottom: 30px;
        }

        .form-error {
          background: linear-gradient(135deg, var(--danger-color), #c9184a);
          color: white;
          padding: 15px;
          border-radius: var(--radius-md);
          margin-bottom: 20px;
          text-align: center;
          font-size: 14px;
        }

        .password-input-wrapper {
          position: relative;
        }

        .password-toggle {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          color: var(--medium-gray);
          cursor: pointer;
          padding: 5px;
          transition: color var(--transition-normal);
        }

        .password-toggle:hover {
          color: var(--primary-color);
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 20px 0;
          font-size: 14px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          color: var(--dark-gray);
        }

        .checkbox-label input {
          width: 16px;
          height: 16px;
          accent-color: var(--primary-color);
        }

        .forgot-password {
          color: var(--primary-color);
          text-decoration: none;
          transition: color var(--transition-normal);
        }

        .forgot-password:hover {
          color: var(--secondary-color);
          text-decoration: underline;
        }

        .auth-submit-btn {
          width: 100%;
          padding: 15px;
          font-size: 1.1rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 25px;
        }

        .divider {
          display: flex;
          align-items: center;
          margin: 25px 0;
          color: var(--medium-gray);
          font-size: 14px;
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--light-gray);
        }

        .divider span {
          padding: 0 15px;
        }

        .social-login {
          display: flex;
          gap: 15px;
          margin-bottom: 30px;
        }

        .social-btn {
          flex: 1;
          padding: 12px;
          border: 2px solid var(--light-gray);
          background: white;
          border-radius: var(--radius-md);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .social-btn:hover:not(:disabled) {
          border-color: var(--primary-color);
          transform: translateY(-2px);
        }

        .social-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .social-btn img {
          width: 20px;
          height: 20px;
        }

        .auth-footer {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid var(--light-gray);
          color: var(--dark-gray);
        }

        .auth-link {
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 600;
          transition: color var(--transition-normal);
        }

        .auth-link:hover {
          color: var(--secondary-color);
          text-decoration: underline;
        }

        .auth-sidebar {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          border-radius: var(--radius-lg);
          padding: 40px;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .sidebar-title {
          font-size: 1.8rem;
          margin-bottom: 30px;
          font-family: var(--font-secondary);
        }

        .benefits-list {
          list-style: none;
          padding: 0;
          margin-bottom: 40px;
        }

        .benefit-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 25px;
          padding-bottom: 25px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .benefit-item:last-child {
          border-bottom: none;
        }

        .benefit-icon {
          font-size: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .benefit-item h4 {
          font-size: 1.1rem;
          margin-bottom: 5px;
          color: white;
        }

        .benefit-item p {
          font-size: 0.9rem;
          opacity: 0.9;
          margin: 0;
        }

        .sidebar-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          text-align: center;
        }

        .stat {
          display: flex;
          flex-direction: column;
        }

        .stat-number {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .stat-label {
          font-size: 0.8rem;
          opacity: 0.9;
        }

        @media (max-width: 768px) {
          .auth-card {
            padding: 30px 20px;
          }

          .auth-sidebar {
            padding: 30px 20px;
          }

          .sidebar-stats {
            grid-template-columns: 1fr;
          }

          .demo-credentials {
            flex-direction: column;
          }

          .demo-btn {
            max-width: none;
          }

          .social-login {
            flex-direction: column;
          }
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
      `}</style>
    </div>
  );
};

export default Login;