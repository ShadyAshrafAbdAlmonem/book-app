import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAuthors } from "../../../api/authors/authors"; 
import "./ManageAuthors.css";

const ManageAuthors = () => {
  const navigate = useNavigate();

  const [authors, setAuthors] = useState([]);
  const [expandedAuthorId, setExpandedAuthorId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAuthors = async () => {
      try {
        const data = await fetchAuthors();
        setAuthors(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load authors.");
      } finally {
        setLoading(false);
      }
    };

    loadAuthors();
  }, []);


  const toggleAuthorDetails = (authorId) => {
    setExpandedAuthorId((prev) => (prev === authorId ? null : authorId));
  };

  const handleStop = (id) => {
    setAuthors((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "active" ? "stopped" : "active" }
          : a
      )
    );
    console.log(`Toggled status for author ${id}`);
  };

  const handleRemove = (id) => {
    if (
      window.confirm(
        "Are you sure you want to remove this author? This action cannot be undone."
      )
    ) {
      setAuthors((prev) => prev.filter((a) => a.id !== id));
      console.log(`Removed author ${id}`);
    }
  };

  const handleBack = () => {
    navigate("/admin-dashboard");
  };


  if (loading) {
    return (
      <div className="manage-authors-page">
        <div className="loading-spinner">Loading authors…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="manage-authors-page">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="manage-authors-page">
      <div className="manage-authors-container">
        <div className="page-header">
          <h1 className="page-title">Manage Authors</h1>
          <button className="back-btn" onClick={handleBack}>
            Back to Dashboard
          </button>
        </div>

        {authors.length === 0 ? (
          <div className="no-authors">
            <p>No authors found.</p>
          </div>
        ) : (
          <div className="authors-table-container">
            <table className="authors-table">
              <thead>
                <tr>
                  <th>Author</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Books Written</th>
                  <th>Total Likes</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {authors.map((author) => (
                  <React.Fragment key={author.id}>
                    <tr
                      className={`author-row ${
                        author.status === "stopped" ? "stopped" : ""
                      } ${
                        expandedAuthorId === author.id ? "expanded" : ""
                      }`}
                      onClick={() => toggleAuthorDetails(author.id)}
                    >
                      <td className="author-info">
                        <div className="author-name">
                          {author.firstName} {author.lastName}
                        </div>
                        <div className="author-join-date">
                          Joined: {author.joinDate}
                        </div>
                      </td>
                      <td>{author.email}</td>
                      <td>{author.phoneNumber}</td>
                      <td>{author.booksWritten}</td>
                      <td>{author.totalLikes}</td>
                      <td>
                        <span
                          className={`status-badge ${author.status}`}
                        >
                          {author.status}
                        </span>
                      </td>
                      <td
                        className="actions-cell"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className={`action-btn ${
                            author.status === "active"
                              ? "stop-btn"
                              : "activate-btn"
                          }`}
                          onClick={() => handleStop(author.id)}
                        >
                          {author.status === "active" ? "Stop" : "Activate"}
                        </button>
                        <button
                          className="action-btn remove-btn"
                          onClick={() => handleRemove(author.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>

                    {expandedAuthorId === author.id && (
                      <tr className="author-details-row">
                        <td colSpan="7">
                          <div className="author-details">
                            <div className="details-section">
                              <h3>Books Written</h3>
                              {author.books.length > 0 ? (
                                <ul className="books-list">
                                  {author.books.map((book) => (
                                    <li key={book.id} className="book-item">
                                      <span className="book-title">
                                        {book.title}
                                      </span>
                                      <span className="book-likes">
                                        {book.likes} likes
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="no-data">No books written</p>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageAuthors;