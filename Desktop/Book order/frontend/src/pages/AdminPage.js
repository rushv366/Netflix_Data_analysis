import React from 'react';
import AdminPanel from '../components/AdminPanel';
import { useAuth } from '../services/auth';
import { Navigate } from 'react-router-dom';
import { FiShield, FiAlertCircle } from 'react-icons/fi';

const AdminPage = () => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-page">
        <div className="spinner"></div>
        <p>Loading admin panel...</p>
      </div>
    );
  }

  if (!user || !isAdmin()) {
    return (
      <div className="unauthorized-page">
        <div className="container">
          <div className="unauthorized-content card-blush">
            <FiAlertCircle className="warning-icon" />
            <h1>Access Denied</h1>
            <p>You don't have permission to access the admin panel.</p>
            <p className="sub-message">
              This area is restricted to administrators only.
            </p>
            <button 
              className="btn-blush"
              onClick={() => window.history.back()}
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <AdminPanel />
    </div>
  );
};

export default AdminPage;