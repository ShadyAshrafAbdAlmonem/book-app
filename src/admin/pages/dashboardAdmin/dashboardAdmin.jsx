import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAdminDashboardStats } from "../../../api/adminDashboardStats/adminDashboardStats"; // Import API
import "./dashboardAdmin.css";

const DashboardAdmin = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchAdminDashboardStats();
        setStats(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);


  const handleCreateAccount = () => navigate("/admin-create-account");
  const handleManageAssistants = () => navigate("/admin-manage-assistants");
  const handleManageBooks = () => navigate("/admin-manage-books");
  const handleManageRejectedBooks = () => navigate("/admin-manage-rejected-books");
  const handleManageUsers = () => navigate("/admin-manage-users");
  const handleManageAuthors = () => navigate("/admin-manage-authors");


  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="loading-spinner">Loading admin dashboard…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dashboard">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <div className="dashboard-actions">
          <button className="create-account-btn" onClick={handleCreateAccount}>
            Create New Account
          </button>
          <button className="manage-assistants-btn" onClick={handleManageAssistants}>
            Manage Assistants
          </button>
          <button className="manage-books-btn" onClick={handleManageBooks}>
            Manage Books
          </button>
          <button className="manage-rejected-books-btn" onClick={handleManageRejectedBooks}>
            Rejected Books
          </button>
          <button className="manage-users-btn" onClick={handleManageUsers}>
            Manage Users
          </button>
          <button className="manage-authors-btn" onClick={handleManageAuthors}>
            Manage Authors
          </button>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Existing Accounts</h3>
          <p className="stat-number">{stats.accounts}</p>
        </div>

        <div className="stat-card">
          <h3>Visitors</h3>
          <p className="stat-number">{stats.visitors}</p>
        </div>

        <div className="stat-card">
          <h3>Authors</h3>
          <p className="stat-number">{stats.authors}</p>
        </div>

        <div className="stat-card">
          <h3>Books Sold</h3>
          <p className="stat-number">{stats.booksSold}</p>
        </div>

        <div className="stat-card">
          <h3>Books Not Sold</h3>
          <p className="stat-number">{stats.booksNotSold}</p>
        </div>

        <div className="stat-card">
          <h3>Best-selling Books</h3>
          <p className="stat-number">{stats.bestSellingBooks}</p>
        </div>

        <div className="stat-card">
          <h3>Least-selling Books</h3>
          <p className="stat-number">{stats.leastSellingBooks}</p>
        </div>

        <div className="stat-card">
          <h3>Assistants</h3>
          <p className="stat-number">{stats.assistants}</p>
        </div>

        <div className="stat-card">
          <h3>Books Accepted</h3>
          <p className="stat-number">{stats.booksAccepted}</p>
        </div>

        <div className="stat-card">
          <h3>Books Rejected</h3>
          <p className="stat-number">{stats.booksRejected}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;