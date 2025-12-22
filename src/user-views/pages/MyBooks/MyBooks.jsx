import React, { useEffect, useState } from "react";
import "./MyBooks.css";

import { mockMyBooks } from "../../../constants/mockMyBooks";

const MyBooks = () => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const loadBooks = async () => {
      try {

        const data = mockMyBooks;

        setBooks(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);


  const handleBookClick = (book) => {
    setSelectedBook(book);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedBook(null);
  };

  const handleDeleteBook = (bookId) => {
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    handleCloseDialog();
  };


  if (loading) {
    return (
      <div className="my-books-page">
        <div className="loading-spinner">Loading your books…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-books-page">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="my-books-page">
      <h1 className="page-title">My Books</h1>

      <div className="books-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <div className="book-image">
              <img src={book.image} alt={book.title} />
            </div>
            <div className="book-info">
              <h3>{book.title}</h3>
              <p>{book.description}</p>
              <button
                className="view-details-btn"
                onClick={() => handleBookClick(book)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedBook && (
        <BookDetailsDialog
          book={selectedBook}
          isOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onDelete={handleDeleteBook}
        />
      )}
    </div>
  );
};


const BookDetailsDialog = ({ book, isOpen, onClose, onDelete }) => {
  if (!isOpen) return null;

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      onDelete(book.id);
    }
  };

  return (
    <div className="dialog-overlay">
      <div className="dialog">
        <div className="dialog-header">
          <h2>{book.title}</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="dialog-content">
          <div className="book-stats">
            <div className="stat">
              <span className="stat-icon">Positive</span>
              <span>{book.likes} Likes</span>
            </div>
            <div className="stat">
              <span className="stat-icon">Negative</span>
              <span>{book.dislikes} Dislikes</span>
            </div>
          </div>

          <div className="comments-section">
            <h3>Comments</h3>
            {book.comments.map((c) => (
              <div key={c.id} className="comment">
                <strong>{c.user}:</strong>
                <p>{c.text}</p>
              </div>
            ))}
          </div>

          <div className="dialog-actions">
            <button className="delete-btn" onClick={handleDelete}>
              Delete Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBooks;