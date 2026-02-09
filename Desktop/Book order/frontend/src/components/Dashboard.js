import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/auth';
import { ordersAPI } from '../services/api';
import { FiPackage, FiClock, FiCheckCircle, FiDollarSign, FiShoppingBag, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    pendingOrders: 0
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [orders]);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + order.total_amount, 0);
    const pendingOrders = orders.filter(order => order.status === 'pending' || order.status === 'processing').length;
    
    setStats({ totalOrders, totalSpent, pendingOrders });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: '#ffc107', label: 'Pending' },
      processing: { color: '#17a2b8', label: 'Processing' },
      shipped: { color: '#007bff', label: 'Shipped' },
      delivered: { color: '#28a745', label: 'Delivered' },
      cancelled: { color: '#dc3545', label: 'Cancelled' }
    };
    
    const config = statusConfig[status.toLowerCase()] || { color: '#6c757d', label: status };
    
    return (
      <span 
        className="status-badge"
        style={{ backgroundColor: config.color }}
      >
        {config.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.username}!</h1>
        <p>Here's an overview of your reading journey with BookSage</p>
      </div>

      {/* Stats Overview */}
      <div className="stats-overview">
        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-icon total-orders">
            <FiShoppingBag />
          </div>
          <div className="stat-info">
            <h3>{stats.totalOrders}</h3>
            <p>Total Orders</p>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-icon total-spent">
            <FiDollarSign />
          </div>
          <div className="stat-info">
            <h3>${stats.totalSpent.toFixed(2)}</h3>
            <p>Total Spent</p>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-icon pending-orders">
            <FiClock />
          </div>
          <div className="stat-info">
            <h3>{stats.pendingOrders}</h3>
            <p>Pending Orders</p>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="stat-icon member-since">
            <FiTrendingUp />
          </div>
          <div className="stat-info">
            <h3>Gold</h3>
            <p>Member Tier</p>
          </div>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <div className="recent-orders-section">
        <div className="section-header">
          <h2>Recent Orders</h2>
          <button className="view-all-btn">View All Orders</button>
        </div>

        {orders.length === 0 ? (
          <div className="no-orders">
            <FiPackage className="no-orders-icon" />
            <h3>No orders yet</h3>
            <p>Start your reading journey by exploring our collection</p>
            <button className="btn-blush">Browse Books</button>
          </div>
        ) : (
          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order, index) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td>{order.order_number}</td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>{order.item_count}</td>
                    <td>${order.total_amount.toFixed(2)}</td>
                    <td>{getStatusBadge(order.status)}</td>
                    <td>
                      <button className="view-order-btn">View Details</button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reading Recommendations */}
      <div className="recommendations-section">
        <div className="section-header">
          <h2>Recommended For You</h2>
          <button className="refresh-btn">Refresh</button>
        </div>
        
        <div className="recommendations-grid">
          <div className="recommendation-card">
            <div className="rec-image"></div>
            <div className="rec-info">
              <h4>Based on your history</h4>
              <p>Explore similar books</p>
            </div>
          </div>
          
          <div className="recommendation-card">
            <div className="rec-image"></div>
            <div className="rec-info">
              <h4>New Releases</h4>
              <p>Latest additions to our collection</p>
            </div>
          </div>
          
          <div className="recommendation-card">
            <div className="rec-image"></div>
            <div className="rec-info">
              <h4>Best Sellers</h4>
              <p>Top picks from our community</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn">
            <FiShoppingBag />
            <span>Continue Shopping</span>
          </button>
          <button className="action-btn">
            <FiPackage />
            <span>Track Orders</span>
          </button>
          <button className="action-btn">
            <FiCheckCircle />
            <span>Update Profile</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .user-dashboard {
          padding: 40px 0;
        }

        .dashboard-header {
          margin-bottom: 50px;
        }

        .dashboard-header h1 {
          font-size: 2.5rem;
          color: var(--dark-color);
          margin-bottom: 10px;
        }

        .dashboard-header p {
          color: var(--medium-gray);
          font-size: 1.1rem;
        }

        .stats-overview {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
          margin-bottom: 50px;
        }

        @media (max-width: 1024px) {
          .stats-overview {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .stats-overview {
            grid-template-columns: 1fr;
          }
        }

        .stat-card {
          background: white;
          border-radius: var(--radius-lg);
          padding: 30px;
          display: flex;
          align-items: center;
          gap: 25px;
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-normal);
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-icon {
          width: 70px;
          height: 70px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: white;
        }

        .total-orders { background: linear-gradient(135deg, #4361ee, #3a0ca3); }
        .total-spent { background: linear-gradient(135deg, #4cc9f0, #3a0ca3); }
        .pending-orders { background: linear-gradient(135deg, #f8961e, #f3722c); }
        .member-since { background: linear-gradient(135deg, #f72585, #7209b7); }

        .stat-info h3 {
          font-size: 2.2rem;
          color: var(--dark-color);
          margin-bottom: 5px;
        }

        .stat-info p {
          color: var(--medium-gray);
          font-size: 1rem;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .section-header h2 {
          font-size: 1.8rem;
          color: var(--dark-color);
        }

        .view-all-btn, .refresh-btn {
          background: transparent;
          border: none;
          color: var(--primary-color);
          font-weight: 500;
          cursor: pointer;
          padding: 10px 20px;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }

        .view-all-btn:hover, .refresh-btn:hover {
          background: rgba(67, 97, 238, 0.1);
        }

        .no-orders {
          text-align: center;
          padding: 60px 40px;
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .no-orders-icon {
          font-size: 4rem;
          color: var(--light-gray);
          margin-bottom: 20px;
        }

        .no-orders h3 {
          font-size: 1.8rem;
          color: var(--dark-gray);
          margin-bottom: 10px;
        }

        .no-orders p {
          color: var(--medium-gray);
          margin-bottom: 30px;
        }

        .orders-table {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        thead {
          background: rgba(67, 97, 238, 0.05);
        }

        th {
          padding: 20px;
          text-align: left;
          font-weight: 600;
          color: var(--dark-gray);
          border-bottom: 2px solid var(--light-gray);
        }

        td {
          padding: 20px;
          border-bottom: 1px solid var(--light-gray);
          color: var(--dark-color);
        }

        tr:hover {
          background: rgba(67, 97, 238, 0.03);
        }

        .status-badge {
          padding: 6px 15px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          color: white;
          display: inline-block;
        }

        .view-order-btn {
          background: var(--primary-color);
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .view-order-btn:hover {
          background: var(--primary-light);
          transform: translateY(-2px);
        }

        .recommendations-section {
          margin: 50px 0;
        }

        .recommendations-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        @media (max-width: 768px) {
          .recommendations-grid {
            grid-template-columns: 1fr;
          }
        }

        .recommendation-card {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-normal);
        }

        .recommendation-card:hover {
          transform: translateY(-5px);
        }

        .rec-image {
          height: 150px;
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          position: relative;
        }

        .rec-image::after {
          content: '📚';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 2rem;
        }

        .rec-info {
          padding: 25px;
        }

        .rec-info h4 {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: var(--dark-color);
        }

        .rec-info p {
          color: var(--medium-gray);
          font-size: 0.9rem;
        }

        .quick-actions {
          margin-top: 50px;
        }

        .quick-actions h2 {
          font-size: 1.8rem;
          color: var(--dark-color);
          margin-bottom: 30px;
        }

        .actions-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        @media (max-width: 768px) {
          .actions-grid {
            grid-template-columns: 1fr;
          }
        }

        .action-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          padding: 30px;
          background: white;
          border: 2px solid var(--light-gray);
          border-radius: var(--radius-lg);
          color: var(--dark-gray);
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .action-btn:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .action-btn svg {
          font-size: 2.5rem;
        }

        .action-btn span {
          font-size: 1.1rem;
          font-weight: 500;
        }

        .dashboard-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 500px;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .orders-table {
            overflow-x: auto;
          }
          
          table {
            font-size: 14px;
          }
          
          th, td {
            padding: 15px 10px;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;