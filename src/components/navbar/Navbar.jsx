import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Your Logo
        </Link>
        <div className="nav-menu">
          <Link to="/home" className="nav-links">
            Home
          </Link>
          <Link to="/booksaved" className="nav-links">
            booksaved
          </Link>
          <Link to="/about" className="nav-links">
            About
          </Link>
          <Link to="/contact" className="nav-links">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
