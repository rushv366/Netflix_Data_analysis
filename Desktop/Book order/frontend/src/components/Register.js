import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/auth';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const { register } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      newErrors.username = 'Username can only contain letters, numbers, and underscores';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, number, and special character';
    }

    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[@$!%*?&]/.test(password)) strength++;
    return strength;
  };

  const handlePasswordChange = (value) => {
    setFormData(prev => ({ ...prev, password: value }));
    setPasswordStrength(checkPasswordStrength(value));
    
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    const result = await register({
      username: formData.username,
      email: formData.email,
      password: formData.password
    });
    
    if (result.success) {
      navigate('/login');
    } else {
      setErrors({ form: result.error });
    }
    
    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'password') {
      handlePasswordChange(value);
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 2) return '#f94144';
    if (passwordStrength <= 3) return '#f8961e';
    if (passwordStrength <= 4) return '#4cc9f0';
    return '#4ade80';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 2) return 'Weak';
    if (passwordStrength <= 3) return 'Fair';
    if (passwordStrength <= 4) return 'Good';
    return 'Strong';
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
            <h1 className="auth-title">Join BookSage</h1>
            <p className="auth-subtitle">Create your account to start your reading journey</p>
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
                <FiUser className="input-icon" />
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`form-control ${errors.username ? 'error' : ''}`}
                placeholder="Choose a username"
                disabled={isSubmitting}
              />
              {errors.username && (
                <span className="error-message">{errors.username}</span>
              )}
            </div>

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <FiMail className="input-icon" />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-control ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                disabled={isSubmitting}
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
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
                  placeholder="Create a strong password"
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
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="password-strength">
                  <div className="strength-meter">
                    <div 
                      className="strength-bar"
                      style={{
                        width: `${(passwordStrength / 5) * 100}%`,
                        backgroundColor: getPasswordStrengthColor()
                      }}
                    ></div>
                  </div>
                  <span className="strength-text">
                    Strength: <span style={{ color: getPasswordStrengthColor() }}>
                      {getPasswordStrengthText()}
                    </span>
                  </span>
                </div>
              )}

              {/* Password Requirements */}
              <div className="password-requirements">
                <p className="requirements-title">Password must contain:</p>
                <ul className="requirements-list">
                  <li className={formData.password.length >= 8 ? 'met' : ''}>
                    <FiCheck /> At least 8 characters
                  </li>
                  <li className={/[a-z]/.test(formData.password) ? 'met' : ''}>
                    <FiCheck /> One lowercase letter
                  </li>
                  <li className={/[A-Z]/.test(formData.password) ? 'met' : ''}>
                    <FiCheck /> One uppercase letter
                  </li>
                  <li className={/\d/.test(formData.password) ? 'met' : ''}>
                    <FiCheck /> One number
                  </li>
                  <li className={/[@$!%*?&]/.test(formData.password) ? 'met' : ''}>
                    <FiCheck /> One special character
                  </li>
                </ul>
              </div>

              {errors.password && (
                <span className="error-message">{errors.password}</span>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                <FiLock className="input-icon" />
                Confirm Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="Confirm your password"
                disabled={isSubmitting}
              />
              {errors.confirmPassword && (
                <span className="error-message">{errors.confirmPassword}</span>
              )}
            </div>

            {/* Terms Agreement */}
            <div className="form-group">
              <label className="checkbox-label terms-label">
                <input type="checkbox" required />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="terms-link">Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="terms-link">Privacy Policy</Link>
                </span>
              </label>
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
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Sign in here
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
            <h2 className="sidebar-title">Benefits of Joining</h2>
            
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <div className="benefit-content">
                <h4>Personalized Recommendations</h4>
                <p>Get book suggestions based on your reading preferences</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">📱</div>
              <div className="benefit-content">
                <h4>Wishlist & Reading Lists</h4>
                <p>Save books for later and track your reading progress</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">⭐</div>
              <div className="benefit-content">
                <h4>Member Rewards</h4>
                <p>Earn points with every purchase for exclusive discounts</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">🚚</div>
              <div className="benefit-content">
                <h4>Free Shipping</h4>
                <p>Free delivery on orders over $50</p>
              </div>
            </div>

            <div className="stats-banner">
              <h3>Join Our Community</h3>
              <div className="community-stats">
                <div className="community-stat">
                  <span className="stat-number">50K+</span>
                  <span className="stat-label">Active Readers</span>
                </div>
                <div className="community-stat">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Books Available</span>
                </div>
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

        .password-strength {
          margin-top: 10px;
        }

        .strength-meter {
          height: 6px;
          background: var(--light-gray);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 5px;
        }

        .strength-bar {
          height: 100%;
          transition: width var(--transition-normal);
        }

        .strength-text {
          font-size: 12px;
          color: var(--medium-gray);
        }

        .password-requirements {
          margin-top: 15px;
          padding: 15px;
          background: rgba(67, 97, 238, 0.05);
          border-radius: var(--radius-md);
        }

        .requirements-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--dark-gray);
          margin-bottom: 10px;
        }

        .requirements-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .requirements-list li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--medium-gray);
          margin-bottom: 8px;
        }

        .requirements-list li.met {
          color: var(--success-color);
        }

        .requirements-list li.met svg {
          color: var(--success-color);
        }

        .checkbox-label.terms-label {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          color: var(--dark-gray);
          cursor: pointer;
        }

        .checkbox-label.terms-label input {
          margin-top: 3px;
          accent-color: var(--primary-color);
        }

        .terms-link {
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 500;
        }

        .terms-link:hover {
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
          margin-top: 20px;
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

        .sidebar-content {
          animation: fadeIn 0.6s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .sidebar-title {
          font-size: 1.8rem;
          margin-bottom: 30px;
          font-family: var(--font-secondary);
          text-align: center;
        }

        .benefit-card {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 25px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-md);
          transition: transform var(--transition-normal);
        }

        .benefit-card:hover {
          transform: translateX(10px);
          background: rgba(255, 255, 255, 0.15);
        }

        .benefit-icon {
          font-size: 1.5rem;
          background: rgba(255, 255, 255, 0.2);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .benefit-content h4 {
          font-size: 1.1rem;
          margin-bottom: 5px;
          color: white;
        }

        .benefit-content p {
          font-size: 0.9rem;
          opacity: 0.9;
          margin: 0;
          line-height: 1.4;
        }

        .stats-banner {
          margin-top: 30px;
          padding: 25px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: var(--radius-lg);
          text-align: center;
        }

        .stats-banner h3 {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: white;
        }

        .community-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .community-stat {
          display: flex;
          flex-direction: column;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.9;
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
          .auth-card {
            padding: 30px 20px;
          }

          .auth-sidebar {
            padding: 30px 20px;
          }

          .community-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;