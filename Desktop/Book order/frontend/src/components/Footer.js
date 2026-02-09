import React from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section">
            <div className="footer-brand">
              <FiBook className="footer-logo-icon" />
              <div>
                <h3 className="footer-brand-name">
                  <span className="gradient-text">Book</span>Sage
                </h3>
                <p className="footer-tagline">
                  Your Gateway to Literary Wisdom
                </p>
              </div>
            </div>
            <p className="footer-description">
              Discover a world of knowledge and imagination with our curated collection 
              of books. From timeless classics to contemporary bestsellers.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li>
                <Link to="/books" className="footer-link">Browse Books</Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">About Us</Link>
              </li>
              <li>
                <Link to="/login" className="footer-link">My Account</Link>
              </li>
              <li>
                <Link to="/cart" className="footer-link">Shopping Cart</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/books?category=Fiction" className="footer-link">Fiction</Link></li>
              <li><Link to="/books?category=Non-Fiction" className="footer-link">Non-Fiction</Link></li>
              <li><Link to="/books?category=Classic" className="footer-link">Classic Literature</Link></li>
              <li><Link to="/books?category=Science+Fiction" className="footer-link">Science Fiction</Link></li>
              <li><Link to="/books?category=Fantasy" className="footer-link">Fantasy</Link></li>
              <li><Link to="/books?category=Romance" className="footer-link">Romance</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FiMapPin className="contact-icon" />
                <span>123 Book Street, Literary City, LC 12345</span>
              </div>
              <div className="contact-item">
                <FiPhone className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <FiMail className="contact-icon" />
                <span>info@booksage.com</span>
              </div>
            </div>
            <div className="newsletter">
              <h5 className="newsletter-title">Stay Updated</h5>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-btn">Subscribe</button>
              </form>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <div className="copyright">
            © {currentYear} BookSage. All rights reserved.
          </div>
          <div className="footer-legal">
            <Link to="/privacy" className="legal-link">Privacy Policy</Link>
            <Link to="/terms" className="legal-link">Terms of Service</Link>
            <Link to="/cookies" className="legal-link">Cookie Policy</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, var(--dark-color), #1a1a2e);
          color: var(--light-color);
          padding: 60px 0 20px;
          margin-top: auto;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          margin-bottom: 40px;
        }

        @media (max-width: 1024px) {
          .footer-content {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
        }

        .footer-section {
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

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .footer-logo-icon {
          font-size: 2.5rem;
          color: var(--primary-light);
        }

        .footer-brand-name {
          font-size: 1.8rem;
          font-weight: 700;
          font-family: var(--font-secondary);
          margin-bottom: 5px;
        }

        .footer-tagline {
          font-size: 0.9rem;
          color: var(--medium-gray);
        }

        .footer-description {
          color: #adb5bd;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .social-links {
          display: flex;
          gap: 15px;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: white;
          font-size: 18px;
          transition: all var(--transition-normal);
          text-decoration: none;
        }

        .social-link:hover {
          background: var(--primary-color);
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(67, 97, 238, 0.3);
        }

        .footer-heading {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 20px;
          color: white;
          position: relative;
          padding-bottom: 10px;
        }

        .footer-heading:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background: linear-gradient(90deg, var(--accent-color), var(--primary-light));
          border-radius: 2px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-link {
          color: #adb5bd;
          text-decoration: none;
          transition: all var(--transition-normal);
          display: inline-block;
          padding: 5px 0;
        }

        .footer-link:hover {
          color: var(--primary-light);
          transform: translateX(5px);
        }

        .contact-info {
          margin-bottom: 25px;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 15px;
          color: #adb5bd;
        }

        .contact-icon {
          color: var(--primary-light);
          font-size: 18px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .newsletter {
          background: rgba(255, 255, 255, 0.05);
          padding: 20px;
          border-radius: var(--radius-md);
        }

        .newsletter-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 15px;
          color: white;
        }

        .newsletter-form {
          display: flex;
          gap: 10px;
        }

        .newsletter-input {
          flex: 1;
          padding: 10px 15px;
          border: none;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-size: 14px;
        }

        .newsletter-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .newsletter-input:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.15);
        }

        .newsletter-btn {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: var(--radius-md);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
          white-space: nowrap;
        }

        .newsletter-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(67, 97, 238, 0.3);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 14px;
          color: #adb5bd;
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }
        }

        .copyright {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .footer-legal {
          display: flex;
          gap: 20px;
        }

        @media (max-width: 480px) {
          .footer-legal {
            flex-direction: column;
            gap: 10px;
          }
        }

        .legal-link {
          color: #adb5bd;
          text-decoration: none;
          transition: color var(--transition-normal);
        }

        .legal-link:hover {
          color: var(--primary-light);
        }
      `}</style>
    </footer>
  );
};

export default Footer;