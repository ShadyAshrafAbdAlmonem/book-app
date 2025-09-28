// assistants/BookDetailBeforeAdventure/BookDetailBeforeAdventure.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BookDetailBeforeAdventure.css';

const BookDetailBeforeAdventure = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get book data from location state
  const { book } = location.state || {};
  
  // Handle case where book data is not available
  if (!book) {
    return (
      <div className="book-detail-page">
        <div className="error-message">
          <h2>Book not found</h2>
          <button className="back-btn" onClick={() => navigate('/Requests')}>
            Back to Requests
          </button>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    // In a real application, this would trigger an actual file download
    console.log(`Downloading file: ${book.fileUrl}`);
    alert(`Downloading: ${book.bookName}`);
  };

  return (
    <div className="book-detail-page">
      <button className="back-btn" onClick={() => navigate('/Requests')}>
        &larr; Back to Requests
      </button>
      
      <div className="book-detail-container">
        <div className="book-header">
          <h1 className="book-title">{book.bookName}</h1>
          <div className="book-type-badge">{book.bookType}</div>
        </div>
        
        <div className="book-info">
          <div className="info-section">
            <h2>Author Information</h2>
            <div className="detail-item">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{book.authorName}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{book.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">{book.phoneNumber}</span>
            </div>
          </div>
          
          <div className="info-section">
            <h2>Book Details</h2>
            <div className="detail-item">
              <span className="detail-label">Number of Pages:</span>
              <span className="detail-value">{book.pageCount}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Type:</span>
              <span className="detail-value">{book.bookType}</span>
            </div>
          </div>
          
          <div className="info-section full-width">
            <h2>Description</h2>
            <p className="book-description">{book.description}</p>
          </div>
          
          <div className="info-section">
            <h2>Actions</h2>
            <button className="download-btn" onClick={handleDownload}>
              Download Book
            </button>
          </div>
        </div>
        
        <div className="book-preview">
          <h2>Preview</h2>
          <div className="preview-container">
            <div className="preview-placeholder">
              <p>Book preview would appear here</p>
              <p>In a real application, this might show a PDF viewer or the first few pages of the book</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailBeforeAdventure;
