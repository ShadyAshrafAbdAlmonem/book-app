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

  const closeDropdown = () => {
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    logout(); 
    navigate("/login");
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
              <Link to="/home" className="dropdown-item" onClick={closeDropdown}>
                Home
              </Link>
              <Link to="/booksaved" className="dropdown-item" onClick={closeDropdown}>
                Saved Books
              </Link>
              <Link to="/about" className="dropdown-item" onClick={closeDropdown}>
                About
              </Link>
              <Link to="/contact" className="dropdown-item" onClick={closeDropdown}>
                Contact Us
              </Link>
              <Link to="/profile" className="dropdown-item" onClick={closeDropdown}>
                My Profile
              </Link>
              <Link to="/my-books" className="dropdown-item" onClick={closeDropdown}>
                My Books
              </Link>
              <Link to="/upload-book" className="dropdown-item" onClick={closeDropdown}>
                Upload Book
              </Link>
              <Link to="/browse-authors" className="dropdown-item" onClick={closeDropdown}>
                Browse Authors
              </Link>

              {isAssistant && (
                <>
                  <div className="dropdown-divider"></div>
                  <Link to="/Dashboard-assistants" className="dropdown-item assistant-link" onClick={closeDropdown}>
                    Assistant Dashboard
                  </Link>
                  <Link to="/Requests" className="dropdown-item assistant-link" onClick={closeDropdown}>
                    Requests
                  </Link>
                  <Link to="/bookDetail/123" className="dropdown-item assistant-link" onClick={closeDropdown}>
                    Book Review (Demo)
                  </Link>
                </>
              )}

              {isAdmin && (
                <>
                  <div className="dropdown-divider"></div>
                  <Link to="/admin-dashboard" className="dropdown-item admin-link" onClick={closeDropdown}>
                    Admin Dashboard
                  </Link>
                  <Link to="/admin-create-account" className="dropdown-item admin-link" onClick={closeDropdown}>
                    Create Account
                  </Link>
                  <Link to="/admin-manage-assistants" className="dropdown-item admin-link" onClick={closeDropdown}>
                    Manage Assistants
                  </Link>
                  <Link to="/admin-manage-books" className="dropdown-item admin-link" onClick={closeDropdown}>
                    Accepted Books
                  </Link>
                  <Link to="/admin-manage-rejected-books" className="dropdown-item admin-link" onClick={closeDropdown}>
                    Rejected Books
                  </Link>
                  <Link to="/admin-manage-users" className="dropdown-item admin-link" onClick={closeDropdown}>
                    Manage Users
                  </Link>
                  <Link to="/admin-manage-authors" className="dropdown-item admin-link" onClick={closeDropdown}>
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

        <Link to="/home" className="website-name" onClick={closeDropdown}>
          BookStore
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;