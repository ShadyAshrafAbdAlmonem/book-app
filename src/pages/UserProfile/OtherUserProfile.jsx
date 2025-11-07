import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserProfile.css";

import { mockUserProfile } from "../../constants/mockUserProfile";

const UserProfile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const loadProfile = async () => {
      try {

        const { user: mockUser, books: mockBooks } = mockUserProfile;

        setUser(mockUser);
        setBooks(mockBooks);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);


  const formatNumber = (num) =>
    num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };


  const handleBookClick = (bookId) => navigate(`/book/${bookId}`);
  const handleUploadBook = () => navigate("/upload-book");


  if (loading) {
    return (
      <div className="user-profile-container page-container">
        <div className="loading-spinner">Loading profile…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-profile-container page-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="user-profile-container page-container">
      <div className="user-profile-card">
        <div className="profile-header">
          <div className="profile-info">
            <div className="profile-image">
              <img src={user.profileImage} alt={user.name} />
            </div>
            <div className="profile-details">
              <h1>{user.name}</h1>
              <p className="profile-email">{user.email}</p>
              <p className="profile-bio">{user.bio}</p>
              <p className="profile-join-date">
                Member since: {formatDate(user.joinDate)}
              </p>
            </div>
          </div>

          <div className="profile-actions">
            <button className="btn-primary" onClick={handleUploadBook}>
              Upload New Book
            </button>
          </div>
        </div>

        <div className="books-section">
          <div className="section-header">
            <h2>My Works</h2>
            <div className="stats-summary">
              <div className="stat-item">
                <span className="stat-value">{books.length}</span>
                <span className="stat-label">Books</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">
                  {formatNumber(
                    books.reduce((s, b) => s + b.fans, 0)
                  )}
                </span>
                <span className="stat-label">Total Fans</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">
                  {formatNumber(
                    books.reduce((s, b) => s + b.buyers, 0)
                  )}
                </span>
                <span className="stat-label">Total Buyers</span>
              </div>
            </div>
          </div>

          <div className="books-table-container">
            <table className="books-table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Status</th>
                  <th>Publication Date</th>
                  <th>Fans</th>
                  <th>Buyers</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr
                    key={book.id}
                    onClick={() => handleBookClick(book.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <td className="book-title">{book.title}</td>
                    <td>
                      <span
                        className={`status-badge ${book.status.toLowerCase()}`}
                      >
                        {book.status}
                      </span>
                    </td>
                    <td>{formatDate(book.publishDate)}</td>
                    <td>{formatNumber(book.fans)}</td>
                    <td>{formatNumber(book.buyers)}</td>
                    <td>{formatNumber(book.comments)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {books.length === 0 && (
            <div className="no-books-message">
              <p>You haven't published any books yet.</p>
              <button className="btn-primary" onClick={handleUploadBook}>
                Upload Your First Book
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;