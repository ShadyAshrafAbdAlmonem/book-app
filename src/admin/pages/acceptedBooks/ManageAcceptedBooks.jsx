import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAcceptedBooks } from "../../../api/acceptedBooks/acceptedBooks"; 
import "./ManageAcceptedBooks.css";

const ManageAcceptedBooks = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const data = await fetchAcceptedBooks();
        setBooks(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load accepted books.");
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);


  const handleStop = (id) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, status: b.status === "active" ? "stopped" : "active" }
          : b
      )
    );
    console.log(`Toggled status for book ${id}`);
  };

  const handleRemove = (id) => {
    if (
      window.confirm(
        "Are you sure you want to remove this book? This action cannot be undone."
      )
    ) {
      setBooks((prev) => prev.filter((b) => b.id !== id));
      console.log(`Removed book ${id}`);
    }
  };

  const handleBack = () => {
    navigate("/admin-dashboard");
  };


  if (loading) {
    return (
      <div className="manage-books-page">
        <div className="loading-spinner">Loading accepted books…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="manage-books-page">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="manage-books-page">
      <div className="manage-books-container">
        <div className="page-header">
          <h1 className="page-title">Manage Accepted Books</h1>
          <button className="back-btn" onClick={handleBack}>
            Back to Dashboard
          </button>
        </div>

        {books.length === 0 ? (
          <div className="no-books">
            <p>No accepted books found.</p>
          </div>
        ) : (
          <div className="books-table-container">
            <table className="books-table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Author</th>
                  <th>Acceptance Date</th>
                  <th>Pages</th>
                  <th>Genre</th>
                  <th>Sales</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr
                    key={book.id}
                    className={book.status === "stopped" ? "stopped" : ""}
                  >
                    <td className="book-title">{book.title}</td>
                    <td>
                      <div className="author-info">
                        <div className="author-name">{book.authorName}</div>
                        <div className="author-email">{book.authorEmail}</div>
                      </div>
                    </td>
                    <td>{book.acceptanceDate}</td>
                    <td>{book.pageCount}</td>
                    <td>{book.genre}</td>
                    <td>{book.salesCount}</td>
                    <td>
                      <span className={`status-badge ${book.status}`}>
                        {book.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        className={`action-btn ${
                          book.status === "active" ? "stop-btn" : "activate-btn"
                        }`}
                        onClick={() => handleStop(book.id)}
                      >
                        {book.status === "active" ? "Stop" : "Activate"}
                      </button>
                      <button
                        className="action-btn remove-btn"
                        onClick={() => handleRemove(book.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageAcceptedBooks;