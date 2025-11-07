import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { useAuth } from "../../contexts/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth(); 
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";
  const isAssistant = user?.role === "assistant";

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");

    logout(); 

    setDropdownOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="user-section">
          <div className="user-profile">
            <img
              src="https://picsum.photos/seed/user123/100/100.jpg"
              alt="User Profile"
            />
          </div>

          <div className="author-dropdown">
            <button
              className="dropdown-toggle"
              onClick={toggleDropdown}
              aria-expanded={dropdownOpen}
            >
              Menu
            </button>

            <div className={`dropdown-content ${dropdownOpen ? "show" : ""}`}>
              <Link to="/home" className="dropdown-item">
                Home
              </Link>
              <Link to="/booksaved" className="dropdown-item">
                Saved Books
              </Link>
              <Link to="/about" className="dropdown-item">
                About
              </Link>
              <Link to="/contact" className="dropdown-item">
                Contact Us
              </Link>
              <Link to="/profile" className="dropdown-item">
                My Profile
              </Link>
              <Link to="/my-books" className="dropdown-item">
                My Books
              </Link>
              <Link to="/upload-book" className="dropdown-item">
                Upload Book
              </Link>
              <Link to="/browse-authors" className="dropdown-item">
                Browse Authors
              </Link>

              {isAssistant && (
                <>
                  <div className="dropdown-divider"></div>
                  <Link to="/Dashboard-assistants" className="dropdown-item assistant-link">
                    Assistant Dashboard
                  </Link>
                  <Link to="/Requests" className="dropdown-item assistant-link">
                    Requests
                  </Link>
                  <Link to="/bookDetail/123" className="dropdown-item assistant-link">
                    Book Review (Demo)
                  </Link>
                </>
              )}

              {isAdmin && (
                <>
                  <div className="dropdown-divider"></div>
                  <Link to="/admin-dashboard" className="dropdown-item admin-link">
                    Admin Dashboard
                  </Link>
                  <Link to="/admin-create-account" className="dropdown-item admin-link">
                    Create Account
                  </Link>
                  <Link to="/admin-manage-assistants" className="dropdown-item admin-link">
                    Manage Assistants
                  </Link>
                  <Link to="/admin-manage-books" className="dropdown-item admin-link">
                    Accepted Books
                  </Link>
                  <Link to="/admin-manage-rejected-books" className="dropdown-item admin-link">
                    Rejected Books
                  </Link>
                  <Link to="/admin-manage-users" className="dropdown-item admin-link">
                    Manage Users
                  </Link>
                  <Link to="/admin-manage-authors" className="dropdown-item admin-link">
                    Manage Authors
                  </Link>
                </>
              )}

              <div className="dropdown-divider"></div>

              <button onClick={handleLogout} className="dropdown-item logout-btn">
                Logout
              </button>
            </div>
          </div>
        </div>

        <Link to="/" className="website-name">
          BookStore
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;