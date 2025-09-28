import React from 'react';
import './DashboardAssistants.css'; // We'll create this CSS file for styling

const Dashboard = () => {
  // Sample data - in a real app, this would come from an API or state management
  const stats = {
    accounts: 1250,
    visitors: 8420,
    authors: 85,
    booksSold: 3240,
    booksNotSold: 760,
    bestSellingBooks: 42,
    leastSellingBooks: 18
  };

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>
      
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
      </div>
    </div>
  );
};

export default Dashboard;
