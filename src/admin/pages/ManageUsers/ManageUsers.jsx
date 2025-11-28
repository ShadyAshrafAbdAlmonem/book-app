import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers } from "../../../api/users/users"; 
import "./ManageUsers.css";

const ManageUsers = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [expandedUserId, setExpandedUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load users.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);


  const toggleUserDetails = (userId) => {
    setExpandedUserId((prev) => (prev === userId ? null : userId));
  };

  const handleStop = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "stopped" : "active" }
          : u
      )
    );
    console.log(`Toggled status for user ${id}`);
  };

  const handleRemove = (id) => {
    if (
      window.confirm(
        "Are you sure you want to remove this user? This action cannot be undone."
      )
    ) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      console.log(`Removed user ${id}`);
    }
  };

  const handleBack = () => {
    navigate("/admin-dashboard");
  };


  if (loading) {
    return (
      <div className="manage-users-page">
        <div className="loading-spinner">Loading users…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="manage-users-page">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="manage-users-page">
      <div className="manage-users-container">
        <div className="page-header">
          <h1 className="page-title">Manage Users</h1>
          <button className="back-btn" onClick={handleBack}>
            Back to Dashboard
          </button>
        </div>

        {users.length === 0 ? (
          <div className="no-users">
            <p>No users found.</p>
          </div>
        ) : (
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Join Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <React.Fragment key={user.id}>
                    <tr
                      className={`user-row ${
                        user.status === "stopped" ? "stopped" : ""
                      } ${
                        expandedUserId === user.id ? "expanded" : ""
                      }`}
                      onClick={() => toggleUserDetails(user.id)}
                    >
                      <td className="user-info">
                        <div className="user-name">
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="user-username">@{user.username}</div>
                      </td>
                      <td>{user.email}</td>
                      <td>{user.joinDate}</td>
                      <td>
                        <span
                          className={`status-badge ${user.status}`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td
                        className="actions-cell"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className={`action-btn ${
                            user.status === "active"
                              ? "stop-btn"
                              : "activate-btn"
                          }`}
                          onClick={() => handleStop(user.id)}
                        >
                          {user.status === "active" ? "Stop" : "Activate"}
                        </button>
                        <button
                          className="action-btn remove-btn"
                          onClick={() => handleRemove(user.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>

                    {expandedUserId === user.id && (
                      <tr className="user-details-row">
                        <td colSpan="5">
                          <div className="user-details">
                            <div className="details-section">
                              <h3>Purchased Books</h3>
                              {user.purchasedBooks.length > 0 ? (
                                <ul className="books-list">
                                  {user.purchasedBooks.map((book) => (
                                    <li key={book.id} className="book-item">
                                      <span className="book-title">
                                        {book.title}
                                      </span>
                                      <span className="purchase-date">
                                        Purchased on: {book.purchaseDate}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="no-data">No purchased books</p>
                              )}
                            </div>

                            <div className="details-section">
                              <h3>Comments</h3>
                              {user.comments.length > 0 ? (
                                <ul className="comments-list">
                                  {user.comments.map((comment) => (
                                    <li key={comment.id} className="comment-item">
                                      <div className="comment-header">
                                        <span className="comment-book">
                                          {comment.bookTitle}
                                        </span>
                                        <span className="comment-date">
                                          {comment.date}
                                        </span>
                                      </div>
                                      <p className="comment-content">
                                        {comment.content}
                                      </p>
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="no-data">No comments</p>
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

export default ManageUsers;