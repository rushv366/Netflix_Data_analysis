import React, { useState } from 'react';
import { FiStar, FiShoppingCart, FiEye, FiBookOpen } from 'react-icons/fi';
import { useAuth } from '../services/auth';
import { cartAPI } from '../services/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const BookCard = ({ book, onViewDetails, isAdmin = false, onEdit, onDelete }) => {
  const { user } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    setIsAdding(true);
    try {
      await cartAPI.addToCart({
        book_id: book.id,
        quantity: 1
      });
      toast.success(`${book.title} added to cart!`);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to add to cart');
    } finally {
      setIsAdding(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FiStar key={i} className="star filled" />);
    }

    if (hasHalfStar) {
      stars.push(<FiStar key="half" className="star half" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FiStar key={`empty-${i}`} className="star empty" />);
    }

    return stars;
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { y: -5, transition: { duration: 0.2 } }
  };

  return (
    <motion.div
      className="book-card card-blush"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Book Badge */}
      {book.stock === 0 && (
        <div className="book-badge out-of-stock">Out of Stock</div>
      )}
      {book.stock < 10 && book.stock > 0 && (
        <div className="book-badge low-stock">Low Stock</div>
      )}

      {/* Book Cover */}
      <div className="book-cover-container">
        <img 
          src={book.cover_image || 'https://via.placeholder.com/150x200?text=Book+Cover'} 
          alt={book.title}
          className="book-cover"
          loading="lazy"
        />
        <div className="book-overlay">
          <button 
            className="overlay-btn view-btn"
            onClick={() => onViewDetails(book)}
            aria-label="View details"
          >
            <FiEye />
          </button>
          {!isAdmin && book.stock > 0 && (
            <button 
              className="overlay-btn cart-btn"
              onClick={handleAddToCart}
              disabled={isAdding}
              aria-label="Add to cart"
            >
              <FiShoppingCart />
              {isAdding && <span className="spinner-small"></span>}
            </button>
          )}
        </div>
      </div>

      {/* Book Info */}
      <div className="book-info">
        <div className="book-category">
          <FiBookOpen />
          <span>{book.category || 'Uncategorized'}</span>
        </div>
        
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        
        <div className="book-rating">
          <div className="stars">
            {renderStars(book.rating)}
            <span className="rating-text">{book.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="book-description">
          {book.description?.substring(0, 80)}
          {book.description?.length > 80 ? '...' : ''}
        </p>

        <div className="book-footer">
          <div className="book-price">
            <span className="price">${book.price.toFixed(2)}</span>
            <span className="stock">Stock: {book.stock}</span>
          </div>
          
          {showActions && (
            <motion.div 
              className="book-actions"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              {isAdmin ? (
                <>
                  <button 
                    className="action-btn edit-btn"
                    onClick={() => onEdit(book)}
                    aria-label="Edit book"
                  >
                    Edit
                  </button>
                  <button 
                    className="action-btn delete-btn"
                    onClick={() => onDelete(book.id)}
                    aria-label="Delete book"
                  >
                    Delete
                  </button>
                </>
              ) : (
                <button 
                  className="btn-blush add-cart-btn"
                  onClick={handleAddToCart}
                  disabled={isAdding || book.stock === 0}
                >
                  <FiShoppingCart />
                  {isAdding ? 'Adding...' : 'Add to Cart'}
                </button>
              )}
            </motion.div>
          )}
        </div>
      </div>

      <style jsx>{`
        .book-card {
          position: relative;
          overflow: hidden;
          transition: all var(--transition-normal);
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .book-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          z-index: 2;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .book-badge.out-of-stock {
          background: linear-gradient(135deg, var(--danger-color), #c9184a);
          color: white;
        }

        .book-badge.low-stock {
          background: linear-gradient(135deg, var(--warning-color), #e85d04);
          color: white;
        }

        .book-cover-container {
          position: relative;
          width: 100%;
          height: 250px;
          overflow: hidden;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
        }

        .book-cover {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-normal);
        }

        .book-card:hover .book-cover {
          transform: scale(1.05);
        }

        .book-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          opacity: 0;
          transition: opacity var(--transition-normal);
        }

        .book-card:hover .book-overlay {
          opacity: 1;
        }

        .overlay-btn {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          border: none;
          background: white;
          color: var(--primary-color);
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-normal);
        }

        .overlay-btn:hover {
          background: var(--primary-color);
          color: white;
          transform: scale(1.1);
        }

        .book-info {
          padding: 20px 0 0;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .book-category {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--medium-gray);
          margin-bottom: 10px;
        }

        .book-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--dark-color);
          margin-bottom: 5px;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .book-author {
          color: var(--dark-gray);
          font-size: 14px;
          margin-bottom: 15px;
        }

        .book-rating {
          margin-bottom: 15px;
        }

        .stars {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .star {
          font-size: 16px;
        }

        .star.filled {
          color: #ffc107;
          fill: #ffc107;
        }

        .star.half {
          color: #ffc107;
        }

        .star.empty {
          color: var(--light-gray);
        }

        .rating-text {
          margin-left: 8px;
          font-size: 14px;
          color: var(--dark-gray);
          font-weight: 500;
        }

        .book-description {
          font-size: 14px;
          color: var(--medium-gray);
          line-height: 1.5;
          margin-bottom: 20px;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .book-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 15px;
          border-top: 1px solid var(--light-gray);
        }

        .book-price {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .stock {
          font-size: 12px;
          color: var(--medium-gray);
        }

        .book-actions {
          display: flex;
          gap: 10px;
        }

        .action-btn {
          padding: 8px 16px;
          border-radius: var(--radius-md);
          border: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .edit-btn {
          background: var(--primary-light);
          color: white;
        }

        .edit-btn:hover {
          background: var(--primary-color);
          transform: translateY(-2px);
        }

        .delete-btn {
          background: transparent;
          color: var(--danger-color);
          border: 2px solid var(--danger-color);
        }

        .delete-btn:hover {
          background: var(--danger-color);
          color: white;
          transform: translateY(-2px);
        }

        .add-cart-btn {
          padding: 8px 16px;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .spinner-small {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-left: 5px;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 768px) {
          .book-actions {
            flex-direction: column;
            width: 100%;
          }
          
          .action-btn {
            width: 100%;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default BookCard;