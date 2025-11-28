import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './savedBooksStyle.css';

export default function BookSavedComponent() {
  const location = useLocation();
  const savedBooks = location.state?.savedBooks || [];
  const navigate = useNavigate();

  const handleBookRead = (book) => {
    if (book.price > 0) {
      alert(`You cannot read "${book.name}" as it is not free.`);
    } else {
      navigate("/readbook", { state: { book } });
    }
  };

  return (
    <div className="booksaved-container page-container">
      <div className="booksaved-header">
        <h1>Saved Books</h1>
        <p>Books you've saved for later</p>
      </div>
      
      {savedBooks.length > 0 ? (
        <div className="books-grid">
          {savedBooks.map((book) => (
            <div key={book.id} className="book-item">
              <div className="book-cover">
                <img
                  src={book.img}
                  alt={book.name}
                  className="book-image"
                />
              </div>
              <div className="book-info">
                <h3 className="book-title">{book.name}</h3>
                <p className="book-price">{book.price === 0 ? 'Free' : `$${book.price}`}</p>
                {book.price === 0 ? (
                  <button
                    className="btn btn-primary"
                    onClick={() => handleBookRead(book)}
                  >
                    Read
                  </button>
                ) : (
                  <p className="book-not-free">
                    This book is not free. Cannot read it.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <h3>No saved books yet</h3>
          <p>Save books you're interested in by clicking the bookmark icon</p>
          <button className="btn btn-primary">Browse Books</button>
        </div>
      )}
    </div>
  );
}
