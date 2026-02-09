import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookList from '../components/BookList';
import { booksAPI } from '../services/api';
import { useAuth } from '../services/auth';
import { FiFilter, FiGrid, FiList, FiSearch, FiX } from 'react-icons/fi';

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, isAdmin } = useAuth();

  const searchQuery = searchParams.get('search') || '';
  const categoryQuery = searchParams.get('category') || '';

  useEffect(() => {
    fetchBooks();
  }, [searchQuery, categoryQuery]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (categoryQuery) params.category = categoryQuery;
      
      const response = await booksAPI.getAll(params);
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const search = formData.get('search');
    
    if (search.trim()) {
      setSearchParams({ search: search.trim() });
    } else {
      setSearchParams({});
    }
  };

  const handleClearSearch = () => {
    setSearchParams({});
  };

  const handleViewDetails = (book) => {
    // TODO: Implement book details modal
    console.log('View details for:', book.title);
  };

  const handleEditBook = (book) => {
    // TODO: Implement edit book modal
    console.log('Edit book:', book.title);
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await booksAPI.delete(bookId);
        setBooks(books.filter(book => book.id !== bookId));
        // Show success message
      } catch (error) {
        console.error('Error deleting book:', error);
        // Show error message
      }
    }
  };

  const categories = [
    'All Categories',
    'Fiction',
    'Non-Fiction',
    'Classic',
    'Science Fiction',
    'Fantasy',
    'Romance',
    'Mystery',
    'Biography',
    'Business',
    'Self-Help'
  ];

  return (
    <div className="books-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Browse Books</h1>
          <p className="page-subtitle">
            Discover {books.length} books in our collection
            {categoryQuery && ` in "${categoryQuery}"`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="container">
          <form onSubmit={handleSearch} className="search-form-large">
            <div className="search-input-group">
              <FiSearch className="search-icon" />
              <input
                type="text"
                name="search"
                defaultValue={searchQuery}
                placeholder="Search books by title, author, or category..."
                className="search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-btn"
                  onClick={handleClearSearch}
                >
                  <FiX />
                </button>
              )}
            </div>
            <button type="submit" className="search-btn btn-blush">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="categories-section">
        <div className="container">
          <div className="categories-scroll">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`category-btn ${categoryQuery === category || (!categoryQuery && category === 'All Categories') ? 'active' : ''}`}
                onClick={() => {
                  if (category === 'All Categories') {
                    setSearchParams({});
                  } else {
                    setSearchParams({ category });
                  }
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="container">
          <BookList
            books={books}
            loading={loading}
            isAdmin={isAdmin()}
            onViewDetails={handleViewDetails}
            onEdit={handleEditBook}
            onDelete={handleDeleteBook}
          />
        </div>
      </div>

      <style jsx>{`
        .books-page {
          padding-bottom: 80px;
        }

        .page-header {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          padding: 60px 0;
          margin-bottom: 40px;
        }

        .page-title {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 15px;
          font-family: var(--font-secondary);
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2.5rem;
          }
        }

        .page-subtitle {
          font-size: 1.2rem;
          opacity: 0.9;
          max-width: 600px;
        }

        .search-section {
          margin-bottom: 40px;
        }

        .search-form-large {
          display: flex;
          gap: 15px;
          max-width: 800px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .search-form-large {
            flex-direction: column;
          }
        }

        .search-input-group {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 20px;
          color: var(--medium-gray);
          font-size: 1.2rem;
        }

        .search-input {
          width: 100%;
          padding: 18px 20px 18px 50px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-lg);
          font-size: 1.1rem;
          transition: all var(--transition-normal);
          background: white;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.1);
        }

        .clear-btn {
          position: absolute;
          right: 15px;
          background: transparent;
          border: none;
          color: var(--medium-gray);
          cursor: pointer;
          padding: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color var(--transition-normal);
        }

        .clear-btn:hover {
          color: var(--danger-color);
        }

        .search-btn {
          padding: 18px 40px;
          font-size: 1.1rem;
          font-weight: 600;
          white-space: nowrap;
        }

        @media (max-width: 768px) {
          .search-btn {
            width: 100%;
          }
        }

        .categories-section {
          margin-bottom: 40px;
          overflow: hidden;
        }

        .categories-scroll {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding: 10px 0;
          scrollbar-width: thin;
          scrollbar-color: var(--primary-color) var(--light-gray);
        }

        .categories-scroll::-webkit-scrollbar {
          height: 6px;
        }

        .categories-scroll::-webkit-scrollbar-track {
          background: var(--light-gray);
          border-radius: 3px;
        }

        .categories-scroll::-webkit-scrollbar-thumb {
          background: var(--primary-color);
          border-radius: 3px;
        }

        .category-btn {
          padding: 12px 24px;
          background: white;
          border: 2px solid var(--light-gray);
          border-radius: 30px;
          color: var(--dark-gray);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
          white-space: nowrap;
          flex-shrink: 0;
        }

        .category-btn:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
          transform: translateY(-2px);
        }

        .category-btn.active {
          background: var(--primary-color);
          border-color: var(--primary-color);
          color: white;
          box-shadow: var(--shadow-md);
        }

        .main-content {
          min-height: 500px;
        }

        @media (max-width: 768px) {
          .page-header {
            padding: 40px 0;
          }

          .search-section {
            margin-bottom: 30px;
          }

          .categories-section {
            margin-bottom: 30px;
          }
        }
      `}</style>
    </div>
  );
};

export default BooksPage;