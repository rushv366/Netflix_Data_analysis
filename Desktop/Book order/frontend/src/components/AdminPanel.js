import React, { useState, useEffect } from 'react';
import { FiUsers, FiBook, FiDollarSign, FiBarChart2, FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { dashboardAPI, booksAPI, adminAPI } from '../services/api';
import { toast } from 'react-toastify';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'books') {
      fetchBooks();
    } else if (activeTab === 'users') {
      fetchUsers();
    }
  }, [activeTab]);

  const fetchDashboardStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  const fetchBooks = async () => {
    try {
      const response = await booksAPI.getAll();
      setBooks(response.data);
    } catch (error) {
      toast.error('Failed to load books');
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getUsers();
      setUsers(response.data);
    } catch (error) {
      toast.error('Failed to load users');
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;
    
    try {
      await booksAPI.delete(bookId);
      setBooks(books.filter(book => book.id !== bookId));
      toast.success('Book deleted successfully');
    } catch (error) {
      toast.error('Failed to delete book');
    }
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setShowAddBookModal(true);
  };

  const handleSaveBook = async (bookData) => {
    try {
      if (editingBook) {
        await booksAPI.update(editingBook.id, bookData);
        toast.success('Book updated successfully');
      } else {
        await booksAPI.create(bookData);
        toast.success('Book added successfully');
      }
      setShowAddBookModal(false);
      setEditingBook(null);
      fetchBooks();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save book');
    }
  };

  const renderDashboard = () => {
    if (loading) {
      return (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      );
    }

    if (!stats) return null;

    return (
      <div className="dashboard-content">
        {/* Stats Overview */}
        <div className="stats-grid">
          <motion.div 
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="stat-icon total-books">
              <FiBook />
            </div>
            <div className="stat-info">
              <h3>{stats.total_books}</h3>
              <p>Total Books</p>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="stat-icon total-users">
              <FiUsers />
            </div>
            <div className="stat-info">
              <h3>{stats.total_users}</h3>
              <p>Total Users</p>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="stat-icon total-orders">
              <FiBarChart2 />
            </div>
            <div className="stat-info">
              <h3>{stats.total_orders}</h3>
              <p>Total Orders</p>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="stat-icon total-revenue">
              <FiDollarSign />
            </div>
            <div className="stat-info">
              <h3>${stats.total_revenue.toFixed(2)}</h3>
              <p>Total Revenue</p>
            </div>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div 
          className="recent-orders"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="section-header">
            <h3>Recent Orders</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent_orders.map((order, index) => (
                  <tr key={index}>
                    <td>{order.order_number}</td>
                    <td>{order.user || 'N/A'}</td>
                    <td>${order.total}</td>
                    <td>
                      <span className={`status-badge status-${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Low Stock Books */}
        <motion.div 
          className="low-stock"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="section-header">
            <h3>Low Stock Books</h3>
          </div>
          <div className="stock-list">
            {stats.low_stock_books.map((book, index) => (
              <div key={index} className="stock-item">
                <div className="book-info">
                  <h4>{book.title}</h4>
                  <p>Stock: {book.stock} units</p>
                </div>
                <div className="book-price">${book.price}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  };

  const renderBooks = () => (
    <div className="books-content">
      <div className="content-header">
        <h2>Book Management</h2>
        <button 
          className="btn-blush"
          onClick={() => setShowAddBookModal(true)}
        >
          <FiPlus /> Add New Book
        </button>
      </div>

      <div className="books-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>
                  <div className="book-cell">
                    <img src={book.cover_image} alt={book.title} className="book-thumbnail" />
                    <span>{book.title}</span>
                  </div>
                </td>
                <td>{book.author}</td>
                <td>
                  <span className="category-tag">{book.category}</span>
                </td>
                <td>${book.price.toFixed(2)}</td>
                <td>
                  <span className={`stock-indicator ${book.stock < 10 ? 'low' : 'good'}`}>
                    {book.stock}
                  </span>
                </td>
                <td>
                  <div className="rating-display">
                    <span className="stars">{'★'.repeat(Math.floor(book.rating))}</span>
                    <span>{book.rating.toFixed(1)}</span>
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEditBook(book)}
                    >
                      <FiEdit2 />
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDeleteBook(book.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="users-content">
      <div className="content-header">
        <h2>User Management</h2>
        <div className="search-box">
          <FiSearch />
          <input type="text" placeholder="Search users..." />
        </div>
      </div>

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>{new Date(user.created_at).toLocaleDateString()}</td>
                <td>
                  <span className={`status-badge status-${user.is_active ? 'active' : 'inactive'}`}>
                    {user.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit-btn">
                      <FiEdit2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your bookstore efficiently</p>
      </div>

      <div className="admin-content">
        {/* Sidebar */}
        <div className="admin-sidebar">
          <nav className="admin-nav">
            <button
              className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <FiBarChart2 /> Dashboard
            </button>
            <button
              className={`nav-item ${activeTab === 'books' ? 'active' : ''}`}
              onClick={() => setActiveTab('books')}
            >
              <FiBook /> Books
            </button>
            <button
              className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              <FiUsers /> Users
            </button>
            <button
              className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <FiDollarSign /> Orders
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="admin-main">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'books' && renderBooks()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'orders' && (
            <div className="orders-content">
              <h2>Orders Management</h2>
              <p>Order management features coming soon...</p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Book Modal */}
      {showAddBookModal && (
        <AddBookModal
          book={editingBook}
          onClose={() => {
            setShowAddBookModal(false);
            setEditingBook(null);
          }}
          onSave={handleSaveBook}
        />
      )}

      <style jsx>{`
        .admin-panel {
          padding: 30px 0;
        }

        .admin-header {
          margin-bottom: 40px;
        }

        .admin-header h1 {
          font-size: 2.5rem;
          color: var(--dark-color);
          margin-bottom: 10px;
        }

        .admin-header p {
          color: var(--medium-gray);
          font-size: 1.1rem;
        }

        .admin-content {
          display: grid;
          grid-template-columns: 250px 1fr;
          gap: 30px;
        }

        @media (max-width: 768px) {
          .admin-content {
            grid-template-columns: 1fr;
          }
        }

        .admin-sidebar {
          background: white;
          border-radius: var(--radius-lg);
          padding: 20px;
          box-shadow: var(--shadow-md);
          height: fit-content;
        }

        .admin-nav {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 20px;
          border: none;
          background: transparent;
          color: var(--dark-gray);
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
          text-align: left;
        }

        .nav-item:hover {
          background: rgba(67, 97, 238, 0.1);
          color: var(--primary-color);
        }

        .nav-item.active {
          background: var(--primary-color);
          color: white;
        }

        .admin-main {
          background: white;
          border-radius: var(--radius-lg);
          padding: 30px;
          box-shadow: var(--shadow-md);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 40px;
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        .stat-card {
          background: white;
          border-radius: var(--radius-lg);
          padding: 25px;
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-normal);
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: white;
        }

        .total-books { background: linear-gradient(135deg, #4361ee, #3a0ca3); }
        .total-users { background: linear-gradient(135deg, #4cc9f0, #3a0ca3); }
        .total-orders { background: linear-gradient(135deg, #f72585, #7209b7); }
        .total-revenue { background: linear-gradient(135deg, #f8961e, #f3722c); }

        .stat-info h3 {
          font-size: 2rem;
          color: var(--dark-color);
          margin-bottom: 5px;
        }

        .stat-info p {
          color: var(--medium-gray);
          font-size: 14px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .section-header h3 {
          font-size: 1.3rem;
          color: var(--dark-color);
        }

        .view-all-btn {
          background: transparent;
          border: none;
          color: var(--primary-color);
          font-weight: 500;
          cursor: pointer;
          padding: 5px 10px;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .view-all-btn:hover {
          background: rgba(67, 97, 238, 0.1);
        }

        .orders-table {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        thead {
          background: rgba(67, 97, 238, 0.05);
        }

        th {
          padding: 15px;
          text-align: left;
          font-weight: 600;
          color: var(--dark-gray);
          font-size: 14px;
          border-bottom: 2px solid var(--light-gray);
        }

        td {
          padding: 15px;
          border-bottom: 1px solid var(--light-gray);
          color: var(--dark-color);
        }

        tr:hover {
          background: rgba(67, 97, 238, 0.03);
        }

        .status-badge {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .status-pending { background: #fff3cd; color: #856404; }
        .status-processing { background: #cce5ff; color: #004085; }
        .status-completed { background: #d4edda; color: #155724; }
        .status-cancelled { background: #f8d7da; color: #721c24; }
        .status-active { background: #d4edda; color: #155724; }
        .status-inactive { background: #f8d7da; color: #721c24; }

        .stock-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .stock-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: rgba(248, 37, 133, 0.05);
          border-radius: var(--radius-md);
        }

        .book-info h4 {
          font-size: 16px;
          margin-bottom: 5px;
          color: var(--dark-color);
        }

        .book-info p {
          font-size: 14px;
          color: var(--medium-gray);
        }

        .book-price {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--primary-color);
        }

        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .content-header h2 {
          font-size: 1.8rem;
          color: var(--dark-color);
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          background: white;
        }

        .search-box input {
          border: none;
          outline: none;
          min-width: 200px;
          font-size: 14px;
        }

        .book-cell {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .book-thumbnail {
          width: 40px;
          height: 60px;
          border-radius: 4px;
          object-fit: cover;
        }

        .category-tag {
          padding: 5px 10px;
          background: rgba(67, 97, 238, 0.1);
          color: var(--primary-color);
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
        }

        .stock-indicator {
          padding: 5px 10px;
          border-radius: 4px;
          font-weight: 600;
          font-size: 12px;
        }

        .stock-indicator.good {
          background: #d4edda;
          color: #155724;
        }

        .stock-indicator.low {
          background: #fff3cd;
          color: #856404;
        }

        .rating-display {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .rating-display .stars {
          color: #ffc107;
          font-size: 14px;
        }

        .action-buttons {
          display: flex;
          gap: 10px;
        }

        .action-btn {
          width: 35px;
          height: 35px;
          border-radius: var(--radius-md);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .edit-btn {
          background: rgba(67, 97, 238, 0.1);
          color: var(--primary-color);
        }

        .edit-btn:hover {
          background: var(--primary-color);
          color: white;
        }

        .delete-btn {
          background: rgba(249, 65, 68, 0.1);
          color: var(--danger-color);
        }

        .delete-btn:hover {
          background: var(--danger-color);
          color: white;
        }

        .role-badge {
          padding: 5px 10px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
        }

        .role-admin { background: #4361ee; color: white; }
        .role-customer { background: #4cc9f0; color: white; }

        .loading-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .admin-main {
            padding: 20px;
          }

          .content-header {
            flex-direction: column;
            align-items: stretch;
          }

          .search-box input {
            min-width: auto;
            width: 100%;
          }

          table {
            font-size: 14px;
          }

          th, td {
            padding: 10px;
          }
        }
      `}</style>
    </div>
  );
};

// Add Book Modal Component
const AddBookModal = ({ book, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: book?.title || '',
    author: book?.author || '',
    description: book?.description || '',
    price: book?.price || '',
    stock: book?.stock || '',
    category: book?.category || '',
    isbn: book?.isbn || '',
    cover_image: book?.cover_image || '',
    rating: book?.rating || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay">
      <motion.div 
        className="modal-content"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
      >
        <div className="modal-header">
          <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Author *</label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({...formData, author: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Price *</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Stock *</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              />
            </div>
            
            <div className="form-group">
              <label>ISBN</label>
              <input
                type="text"
                value={formData.isbn}
                onChange={(e) => setFormData({...formData, isbn: e.target.value})}
              />
            </div>
            
            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="4"
              />
            </div>
            
            <div className="form-group full-width">
              <label>Cover Image URL</label>
              <input
                type="url"
                value={formData.cover_image}
                onChange={(e) => setFormData({...formData, cover_image: e.target.value})}
                placeholder="https://example.com/book-cover.jpg"
              />
            </div>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn-outline-blush" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-blush">
              {book ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </motion.div>
      
      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }
        
        .modal-content {
          background: white;
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 700px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: var(--shadow-xl);
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 25px 30px;
          border-bottom: 1px solid var(--light-gray);
        }
        
        .modal-header h2 {
          margin: 0;
          color: var(--dark-color);
        }
        
        .close-btn {
          background: transparent;
          border: none;
          font-size: 2rem;
          color: var(--medium-gray);
          cursor: pointer;
          line-height: 1;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all var(--transition-normal);
        }
        
        .close-btn:hover {
          background: var(--light-gray);
          color: var(--dark-color);
        }
        
        form {
          padding: 30px;
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }
        
        .full-width {
          grid-column: 1 / -1;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: var(--dark-gray);
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 10px 15px;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-md);
          font-size: 16px;
          transition: border-color var(--transition-normal);
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          padding-top: 20px;
          border-top: 1px solid var(--light-gray);
        }
        
        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          .modal-header,
          form {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminPanel;