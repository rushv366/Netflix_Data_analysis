import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/auth';
import { FiBook, FiShoppingCart, FiUser, FiLogOut, FiMenu, FiX, FiSearch, FiHome, FiBookOpen } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const { user, logout, isAdmin } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/books?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <header className="header glass-effect">
      <nav className="container">
        <div className="nav-content">
          {/* Logo */}
          <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
            <FiBook className="logo-icon" />
            <span className="logo-text">
              <span className="gradient-text">Book</span>Sage
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            <div className="nav-links">
              <Link to="/" className="nav-link">
                <FiHome /> Home
              </Link>
              <Link to="/books" className="nav-link">
                <FiBookOpen /> Browse Books
              </Link>
              <Link to="/about" className="nav-link">
                About Us
              </Link>
              
              {user && (
                <>
                  <Link to="/cart" className="nav-link cart-link">
                    <FiShoppingCart /> Cart
                    {user.cartCount > 0 && (
                      <span className="cart-badge">{user.cartCount}</span>
                    )}
                  </Link>
                  
                  {isAdmin() && (
                    <Link to="/admin" className="nav-link admin-link">
                      Admin Panel
                    </Link>
                  )}
                </>
              )}
            </div>

            <div className="nav-actions">
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="search-form">
                <input
                  type="text"
                  placeholder="Search books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <button type="submit" className="search-btn">
                  <FiSearch />
                </button>
              </form>

              {/* User Actions */}
              <div className="user-actions">
                {user ? (
                  <div className="user-menu">
                    <div className="user-info">
                      <FiUser className="user-icon" />
                      <span className="username">{user.username}</span>
                      <span className="user-role">{user.role}</span>
                    </div>
                    <button onClick={handleLogout} className="logout-btn">
                      <FiLogOut /> Logout
                    </button>
                  </div>
                ) : (
                  <div className="auth-buttons">
                    <Link to="/login" className="btn-outline-blush">
                      <FiUser /> Login
                    </Link>
                    <Link to="/register" className="btn-blush">
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="mobile-menu"
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
            >
              <motion.form onSubmit={handleSearch} className="mobile-search" variants={itemVariants}>
                <input
                  type="text"
                  placeholder="Search books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <button type="submit" className="search-btn">
                  <FiSearch />
                </button>
              </motion.form>

              <motion.div className="mobile-nav-links" variants={itemVariants}>
                <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                  <FiHome /> Home
                </Link>
                <Link to="/books" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                  <FiBookOpen /> Browse Books
                </Link>
                <Link to="/about" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                  About Us
                </Link>
                
                {user && (
                  <>
                    <Link to="/cart" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                      <FiShoppingCart /> Cart
                      {user.cartCount > 0 && (
                        <span className="cart-badge">{user.cartCount}</span>
                      )}
                    </Link>
                    
                    {isAdmin() && (
                      <Link to="/admin" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                        Admin Panel
                      </Link>
                    )}
                  </>
                )}
              </motion.div>

              <motion.div className="mobile-auth" variants={itemVariants}>
                {user ? (
                  <div className="mobile-user-info">
                    <div className="user-info">
                      <FiUser className="user-icon" />
                      <div>
                        <span className="username">{user.username}</span>
                        <span className="user-role">{user.role}</span>
                      </div>
                    </div>
                    <button onClick={handleLogout} className="btn-outline-blush logout-btn">
                      <FiLogOut /> Logout
                    </button>
                  </div>
                ) : (
                  <div className="mobile-auth-buttons">
                    <Link to="/login" className="btn-outline-blush" onClick={() => setIsMenuOpen(false)}>
                      <FiUser /> Login
                    </Link>
                    <Link to="/register" className="btn-blush" onClick={() => setIsMenuOpen(false)}>
                      Sign Up
                    </Link>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          padding: 15px 0;
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-size: 1.8rem;
          font-weight: 700;
          font-family: var(--font-secondary);
          color: var(--dark-color);
        }

        .logo-icon {
          font-size: 2rem;
          color: var(--primary-color);
        }

        .logo-text {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 40px;
          flex: 1;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }
        }

        .nav-links {
          display: flex;
          gap: 25px;
          align-items: center;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: var(--dark-gray);
          font-weight: 500;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
          position: relative;
        }

        .nav-link:hover {
          color: var(--primary-color);
          background: rgba(67, 97, 238, 0.1);
        }

        .cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: var(--accent-color);
          color: white;
          font-size: 12px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-left: auto;
        }

        .search-form {
          display: flex;
          align-items: center;
          background: white;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          overflow: hidden;
          transition: border-color var(--transition-normal);
        }

        .search-form:focus-within {
          border-color: var(--primary-color);
        }

        .search-input {
          border: none;
          padding: 10px 15px;
          width: 200px;
          font-size: 14px;
          background: transparent;
        }

        .search-input:focus {
          outline: none;
        }

        .search-btn {
          background: transparent;
          border: none;
          padding: 10px 15px;
          cursor: pointer;
          color: var(--medium-gray);
          transition: color var(--transition-normal);
        }

        .search-btn:hover {
          color: var(--primary-color);
        }

        .user-actions {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .user-menu {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          background: rgba(67, 97, 238, 0.1);
          border-radius: var(--radius-md);
        }

        .user-icon {
          color: var(--primary-color);
          font-size: 18px;
        }

        .username {
          font-weight: 500;
          color: var(--dark-color);
        }

        .user-role {
          font-size: 12px;
          padding: 2px 8px;
          background: var(--primary-color);
          color: white;
          border-radius: 10px;
          text-transform: uppercase;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: none;
          color: var(--danger-color);
          cursor: pointer;
          font-weight: 500;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .logout-btn:hover {
          background: rgba(249, 65, 68, 0.1);
        }

        .auth-buttons {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .mobile-menu-btn {
          display: none;
          background: transparent;
          border: none;
          font-size: 24px;
          color: var(--dark-color);
          cursor: pointer;
          padding: 5px;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .mobile-menu-btn:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block;
          }
        }

        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border-radius: 0 0 var(--radius-lg) var(--radius-lg);
          box-shadow: var(--shadow-lg);
          padding: 20px;
          margin: 0 20px;
          border: 1px solid rgba(0, 0, 0, 0.1);
        }

        .mobile-search {
          display: flex;
          margin-bottom: 20px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .mobile-search .search-input {
          flex: 1;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 20px;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          text-decoration: none;
          color: var(--dark-gray);
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .mobile-nav-link:hover {
          background: rgba(67, 97, 238, 0.1);
          color: var(--primary-color);
        }

        .mobile-auth-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .mobile-user-info {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .mobile-user-info .user-info {
          padding: 15px;
          background: rgba(67, 97, 238, 0.05);
        }
      `}</style>
    </header>
  );
};

export default Header;