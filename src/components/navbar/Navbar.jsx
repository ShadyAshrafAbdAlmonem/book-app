import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left side - User profile and dropdown */}
        <div className="user-section">
          <div className="user-profile">
            <img src="https://picsum.photos/seed/user123/100/100.jpg" alt="User Profile" />
          </div>
          
          <div className="author-dropdown">
            <button className="dropdown-toggle" onClick={toggleDropdown}>
              Menu
            </button>
            <div className={`dropdown-content ${dropdownOpen ? 'show' : ''}`}>
              <Link to="/home" className="dropdown-item">
                <i className="fas fa-home"></i> Home
              </Link>
              <Link to="/booksaved" className="dropdown-item">
                <i className="fas fa-bookmark"></i> booksaved
              </Link>
              <Link to="/about" className="dropdown-item">
                <i className="fas fa-info-circle"></i> About
              </Link>
              <Link to="/contact" className="dropdown-item">
                <i className="fas fa-envelope"></i> Contact Us
              </Link>
              <Link to="/profile" className="dropdown-item">
                <i className="fas fa-user"></i> My Profile
              </Link>
              <Link to="/upload-book" className="dropdown-item">
                <i className="fas fa-upload"></i> Upload Book
              </Link>
              <Link to="/browse-authors" className="dropdown-item">
                <i className="fas fa-users"></i> Browse Authors
              </Link>
              <div className="dropdown-divider"></div>
              <Link to="/logout" className="dropdown-item">
                <i className="fas fa-sign-out-alt"></i> Logout
              </Link>
            </div>
          </div>
        </div>
        
        {/* Right side - Website name */}
        <Link to="/" className="website-name">BookStore</Link>
      </div>
    </nav>
  );
};

export default Navbar;
