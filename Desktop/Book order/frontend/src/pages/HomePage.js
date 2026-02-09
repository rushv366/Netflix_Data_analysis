import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBook, FiSearch, FiStar, FiTrendingUp, FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import BookCard from '../components/BookCard';
import { booksAPI } from '../services/api';
import { useAuth } from '../services/auth';

const HomePage = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await booksAPI.getAll();
      const books = response.data;
      
      // Filter featured books (high rating and good stock)
      const featured = books
        .filter(book => book.rating >= 4.5 && book.stock > 0)
        .slice(0, 8);
      
      // Filter new releases (assuming recent dates)
      const newReleases = books
        .sort((a, b) => new Date(b.published_date) - new Date(a.published_date))
        .slice(0, 6);
      
      // Filter best sellers (high rating and low stock turnover)
      const bestSellers = books
        .filter(book => book.rating >= 4.0)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
      
      setFeaturedBooks(featured);
      setNewReleases(newReleases);
      setBestSellers(bestSellers);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const heroSlides = [
    {
      title: "Discover Your Next Favorite Book",
      subtitle: "Explore our curated collection of 10,000+ books",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
      cta: "Browse Collection",
      link: "/books"
    },
    {
      title: "Summer Reading Sale",
      subtitle: "Up to 50% off on selected titles",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
      cta: "Shop Now",
      link: "/books?category=Sale"
    },
    {
      title: "Join Our Reading Community",
      subtitle: "Get personalized recommendations and member benefits",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
      cta: user ? "View Profile" : "Sign Up Free",
      link: user ? "/profile" : "/register"
    }
  ];

  const features = [
    {
      icon: <FiBook />,
      title: "Vast Collection",
      description: "10,000+ books across all genres"
    },
    {
      icon: <FiSearch />,
      title: "Easy Discovery",
      description: "Smart search and personalized recommendations"
    },
    {
      icon: <FiStar />,
      title: "Curated Quality",
      description: "Hand-picked by our expert librarians"
    },
    {
      icon: <FiTrendingUp />,
      title: "Best Prices",
      description: "Competitive prices with regular discounts"
    }
  ];

  const categories = [
    { name: "Fiction", count: "1,200+", color: "#4361ee" },
    { name: "Science Fiction", count: "800+", color: "#4cc9f0" },
    { name: "Romance", count: "900+", color: "#f72585" },
    { name: "Mystery", count: "700+", color: "#7209b7" },
    { name: "Biography", count: "600+", color: "#f8961e" },
    { name: "Business", count: "500+", color: "#2a9d8f" }
  ];

  const renderBookSection = (title, books, showViewAll = true) => (
    <section className="book-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {showViewAll && (
          <Link to="/books" className="view-all-link">
            View All <FiArrowRight />
          </Link>
        )}
      </div>
      {loading ? (
        <div className="loading-grid">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="book-skeleton"></div>
          ))}
        </div>
      ) : (
        <div className="books-grid">
          {books.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <BookCard book={book} onViewDetails={() => {}} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-slider">
          {heroSlides.map((slide, index) => (
            <motion.div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === currentSlide ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            >
              <div 
                className="hero-background" 
                style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${slide.image})` }}
              />
              <div className="hero-content container">
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="hero-subtitle"
                >
                  {slide.subtitle}
                </motion.p>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <Link to={slide.link} className="hero-cta btn-blush">
                    {slide.cta}
                    <FiArrowRight />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
          
          {/* Slider Controls */}
          <div className="slider-controls">
            <button 
              className="slider-btn prev"
              onClick={() => setCurrentSlide((prev) => (prev - 1 + 3) % 3)}
            >
              <FiChevronLeft />
            </button>
            <div className="slider-dots">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
            <button 
              className="slider-btn next"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % 3)}
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card card-blush"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title text-center">Browse by Category</h2>
          <p className="section-subtitle text-center">
            Discover books from your favorite genres
          </p>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                className="category-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                style={{ '--category-color': category.color }}
              >
                <div className="category-content">
                  <h3>{category.name}</h3>
                  <p>{category.count} Books</p>
                  <Link 
                    to={`/books?category=${category.name}`} 
                    className="category-link"
                  >
                    Explore <FiArrowRight />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="featured-section">
        <div className="container">
          {renderBookSection("Featured Books", featuredBooks)}
        </div>
      </section>

      {/* New Releases */}
      <section className="new-releases-section">
        <div className="container">
          {renderBookSection("New Releases", newReleases)}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bestsellers-section">
        <div className="container">
          {renderBookSection("Best Sellers", bestSellers)}
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content card-blush">
            <h2>Start Your Reading Journey Today</h2>
            <p>Join thousands of readers who trust BookSage for their literary needs</p>
            <div className="cta-buttons">
              <Link to="/books" className="btn-blush">
                Browse Books
              </Link>
              {!user && (
                <Link to="/register" className="btn-outline-blush">
                  Join Free
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .homepage {
          padding-bottom: 80px;
        }

        .hero-section {
          position: relative;
          height: 600px;
          overflow: hidden;
          margin-bottom: 80px;
        }

        @media (max-width: 768px) {
          .hero-section {
            height: 500px;
          }
        }

        .hero-slider {
          position: relative;
          height: 100%;
        }

        .hero-slide {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .hero-slide.active {
          opacity: 1;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-size: cover;
          background-position: center;
          filter: brightness(0.7);
        }

        .hero-content {
          position: relative;
          z-index: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          color: white;
          max-width: 800px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .hero-content h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 20px;
          font-family: var(--font-secondary);
        }

        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 2.5rem;
          }
        }

        .hero-subtitle {
          font-size: 1.3rem;
          margin-bottom: 40px;
          opacity: 0.9;
          max-width: 600px;
        }

        .hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 1.1rem;
          padding: 15px 40px;
        }

        .slider-controls {
          position: absolute;
          bottom: 40px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 20px;
          z-index: 2;
        }

        .slider-btn {
          background: rgba(255, 255, 255, 0.2);
          border: none;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          font-size: 1.5rem;
          transition: all var(--transition-normal);
          backdrop-filter: blur(5px);
        }

        .slider-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }

        .slider-dots {
          display: flex;
          gap: 10px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all var(--transition-normal);
          padding: 0;
        }

        .dot.active {
          background: white;
          transform: scale(1.2);
        }

        .features-section {
          padding: 80px 0;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }

        .feature-card {
          padding: 30px;
          text-align: center;
          transition: transform var(--transition-normal);
        }

        .feature-icon {
          font-size: 2.5rem;
          color: var(--primary-color);
          margin-bottom: 20px;
        }

        .feature-title {
          font-size: 1.3rem;
          margin-bottom: 15px;
          color: var(--dark-color);
        }

        .feature-description {
          color: var(--medium-gray);
          line-height: 1.5;
        }

        .categories-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .section-title {
          font-size: 2.5rem;
          margin-bottom: 15px;
          color: var(--dark-color);
        }

        .section-subtitle {
          font-size: 1.2rem;
          color: var(--medium-gray);
          margin-bottom: 40px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .text-center {
          text-align: center;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        @media (max-width: 768px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .categories-grid {
            grid-template-columns: 1fr;
          }
        }

        .category-card {
          background: white;
          border-radius: var(--radius-lg);
          padding: 40px 30px;
          text-align: center;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: all var(--transition-normal);
          border: 3px solid transparent;
        }

        .category-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: var(--category-color);
        }

        .category-card:hover {
          border-color: var(--category-color);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        }

        .category-content h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          color: var(--dark-color);
        }

        .category-content p {
          color: var(--medium-gray);
          margin-bottom: 20px;
        }

        .category-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--category-color);
          text-decoration: none;
          font-weight: 600;
          transition: all var(--transition-normal);
        }

        .category-link:hover {
          gap: 12px;
        }

        .book-section {
          margin: 80px 0;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }

        .view-all-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 600;
          transition: all var(--transition-normal);
        }

        .view-all-link:hover {
          gap: 12px;
        }

        .loading-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        @media (max-width: 1024px) {
          .loading-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .loading-grid {
            grid-template-columns: 1fr;
          }
        }

        .book-skeleton {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          border-radius: var(--radius-lg);
          height: 400px;
          animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
          0% {
            background-position: -200px 0;
          }
          100% {
            background-position: 200px 0;
          }
        }

        .books-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        @media (max-width: 1024px) {
          .books-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .books-grid {
            grid-template-columns: 1fr;
          }
        }

        .featured-section {
          background: white;
        }

        .new-releases-section {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 80px 0;
        }

        .bestsellers-section {
          background: white;
          padding: 80px 0;
        }

        .cta-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%);
        }

        .cta-content {
          text-align: center;
          padding: 60px;
          background: white;
          max-width: 800px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .cta-content {
            padding: 40px 20px;
          }
        }

        .cta-content h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          color: var(--dark-color);
        }

        .cta-content p {
          font-size: 1.2rem;
          color: var(--medium-gray);
          margin-bottom: 40px;
        }

        .cta-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 480px) {
          .cta-buttons {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
    </div>
  );
};

export default HomePage;