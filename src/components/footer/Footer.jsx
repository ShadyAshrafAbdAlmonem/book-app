import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Navigation</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/home">Dashboard</Link></li>
            <li><Link to="/booksaved">Saved Books</Link></li>
            <li><Link to="/readbook">Read Book</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Payment Methods</h3>
          <ul className="footer-links">
            <li><Link to="/buy">Purchase Books</Link></li>
            <li><Link to="/visa-payment">Visa Payment</Link></li>
            <li><Link to="/mastercard-payment">MasterCard Payment</Link></li>
            <li><Link to="/vodafone-payment">Vodafone Payment</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Account</h3>
          <ul className="footer-links">
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/">Register</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>About Us</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Your Bookstore. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
