import React, { useState, useEffect } from 'react';
import BookCard from './BookCard';
import { FiFilter, FiGrid, FiList, FiSearch, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { booksAPI } from '../services/api';

const BookList = ({ 
  books = [], 
  loading = false, 
  isAdmin = false, 
  onEdit, 
  onDelete,
  onViewDetails 
}) => {
  const [viewMode, setViewMode] = useState('grid');
  const [filteredBooks, setFilteredBooks] = useState(books);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    filterAndSortBooks();
  }, [books, selectedCategory, priceRange, searchQuery, sortBy]);

  const fetchCategories = async () => {
    try {
      const response = await booksAPI.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const filterAndSortBooks = () => {
    let filtered = [...books];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(book => book.category === selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(book => 
      book.price >= priceRange[0] && book.price <= priceRange[1]
    );

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category?.toLowerCase().includes(query)
      );
    }

    // Sort books
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.published_date) - new Date(a.published_date));
        break;
      default:
        // Featured sorting (default)
        filtered.sort((a, b) => b.rating - a.rating || b.stock - a.stock);
    }

    setFilteredBooks(filtered);
  };

  const handlePriceRangeChange = (min, max) => {
    setPriceRange([min, max]);
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setPriceRange([0, 100]);
    setSearchQuery('');
    setSortBy('featured');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading books...</p>
      </div>
    );
  }

  return (
    <div className="book-list-container">
      {/* Controls */}
      <div className="list-controls">
        <div className="controls-left">
          <button 
            className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <FiGrid />
          </button>
          <button 
            className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            aria-label="List view"
          >
            <FiList />
          </button>
          
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search books..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button 
                className="clear-search"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <FiX />
              </button>
            )}
          </div>
        </div>

        <div className="controls-right">
          <button 
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
            aria-label="Toggle filters"
          >
            <FiFilter />
            Filters
          </button>

          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="title">Title A-Z</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div 
            className="filters-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="filters-content">
              <div className="filter-section">
                <h4 className="filter-title">Categories</h4>
                <div className="category-filters">
                  <button
                    className={`category-filter ${selectedCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('all')}
                  >
                    All Categories
                  </button>
                  {categories.map((category, index) => (
                    <button
                      key={index}
                      className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <h4 className="filter-title">Price Range</h4>
                <div className="price-range">
                  <div className="price-display">
                    <span>${priceRange[0].toFixed(2)}</span>
                    <span>${priceRange[1].toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={priceRange[0]}
                    onChange={(e) => handlePriceRangeChange(Number(e.target.value), priceRange[1])}
                    className="range-slider"
                  />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={priceRange[1]}
                    onChange={(e) => handlePriceRangeChange(priceRange[0], Number(e.target.value))}
                    className="range-slider"
                  />
                </div>
              </div>

              <div className="filter-actions">
                <button className="btn-outline-blush" onClick={resetFilters}>
                  Reset Filters
                </button>
                <button className="btn-blush" onClick={() => setShowFilters(false)}>
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Info */}
      <div className="results-info">
        <p>
          Showing {filteredBooks.length} of {books.length} books
          {selectedCategory !== 'all' && ` in "${selectedCategory}"`}
          {searchQuery && ` for "${searchQuery}"`}
        </p>
      </div>

      {/* Book List */}
      {filteredBooks.length === 0 ? (
        <div className="no-results">
          <div className="no-results-content">
            <h3>No books found</h3>
            <p>Try adjusting your filters or search term</p>
            <button className="btn-blush" onClick={resetFilters}>
              Reset All Filters
            </button>
          </div>
        </div>
      ) : (
        <div className={`book-list ${viewMode}`}>
          <AnimatePresence>
            {filteredBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <BookCard
                  book={book}
                  onViewDetails={onViewDetails}
                  isAdmin={isAdmin}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <style jsx>{`
        .book-list-container {
          padding: 20px 0;
        }

        .list-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding: 15px;
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          flex-wrap: wrap;
          gap: 15px;
        }

        .controls-left, .controls-right {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .view-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 2px solid var(--light-gray);
          background: transparent;
          border-radius: var(--radius-md);
          color: var(--medium-gray);
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .view-toggle:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        .view-toggle.active {
          background: var(--primary-color);
          border-color: var(--primary-color);
          color: white;
        }

        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 15px;
          color: var(--medium-gray);
        }

        .search-input {
          padding: 10px 15px 10px 40px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          font-size: 14px;
          width: 250px;
          transition: all var(--transition-normal);
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        .clear-search {
          position: absolute;
          right: 10px;
          background: transparent;
          border: none;
          color: var(--medium-gray);
          cursor: pointer;
          padding: 5px;
        }

        .clear-search:hover {
          color: var(--danger-color);
        }

        .filter-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: transparent;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          color: var(--dark-gray);
          cursor: pointer;
          font-weight: 500;
          transition: all var(--transition-normal);
        }

        .filter-toggle:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        .sort-select {
          padding: 10px 15px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          background: white;
          color: var(--dark-gray);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .sort-select:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        .filters-panel {
          overflow: hidden;
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          margin-bottom: 20px;
        }

        .filters-content {
          padding: 25px;
        }

        .filter-section {
          margin-bottom: 25px;
        }

        .filter-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 15px;
          color: var(--dark-color);
        }

        .category-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .category-filter {
          padding: 8px 16px;
          background: var(--light-gray);
          border: none;
          border-radius: 20px;
          color: var(--dark-gray);
          cursor: pointer;
          transition: all var(--transition-normal);
          font-size: 14px;
        }

        .category-filter:hover {
          background: rgba(67, 97, 238, 0.1);
          color: var(--primary-color);
        }

        .category-filter.active {
          background: var(--primary-color);
          color: white;
        }

        .price-range {
          padding: 20px 0;
        }

        .price-display {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-weight: 500;
          color: var(--dark-gray);
        }

        .range-slider {
          width: 100%;
          height: 6px;
          margin: 10px 0;
          -webkit-appearance: none;
          background: linear-gradient(to right, var(--light-gray) 0%, var(--primary-color) 100%);
          border-radius: 3px;
          outline: none;
        }

        .range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--primary-color);
          cursor: pointer;
          box-shadow: var(--shadow-sm);
          border: 3px solid white;
        }

        .filter-actions {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          padding-top: 20px;
          border-top: 1px solid var(--light-gray);
        }

        .results-info {
          padding: 15px;
          background: white;
          border-radius: var(--radius-md);
          margin-bottom: 20px;
          font-size: 14px;
          color: var(--medium-gray);
        }

        .book-list {
          display: grid;
          gap: 25px;
        }

        .book-list.grid {
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        }

        .book-list.list .book-card {
          flex-direction: row;
        }

        .book-list.list .book-cover-container {
          width: 180px;
          height: 250px;
          flex-shrink: 0;
        }

        .no-results {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 400px;
          text-align: center;
          background: white;
          border-radius: var(--radius-lg);
          padding: 40px;
        }

        .no-results-content h3 {
          font-size: 1.8rem;
          color: var(--dark-gray);
          margin-bottom: 10px;
        }

        .no-results-content p {
          color: var(--medium-gray);
          margin-bottom: 20px;
        }

        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .list-controls {
            flex-direction: column;
            align-items: stretch;
          }

          .controls-left, .controls-right {
            flex-wrap: wrap;
          }

          .search-input {
            width: 100%;
          }

          .book-list.list .book-card {
            flex-direction: column;
          }

          .book-list.list .book-cover-container {
            width: 100%;
            height: 200px;
          }
        }
      `}</style>
    </div>
  );
};

export default BookList;