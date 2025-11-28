import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAssistants } from "../../../api/assistants/assistants"; 
import "./ManageAssistants.css";

const ManageAssistants = () => {
  const navigate = useNavigate();

  const [assistants, setAssistants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const loadAssistants = async () => {
      try {
        const data = await fetchAssistants();
        setAssistants(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load assistants.");
      } finally {
        setLoading(false);
      }
    };

    loadAssistants();
  }, []);


  const handleStop = (id) => {
    setAssistants((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "active" ? "stopped" : "active" }
          : a
      )
    );
    console.log(`Toggled status for assistant ${id}`);
  };

  const handleRemove = (id) => {
    if (
      window.confirm(
        "Are you sure you want to remove this assistant? This action cannot be undone."
      )
    ) {
      setAssistants((prev) => prev.filter((a) => a.id !== id));
      console.log(`Removed assistant ${id}`);
    }
  };

  const handleBack = () => {
    navigate("/admin-dashboard");
  };

  if (loading) {
    return (
      <div className="manage-assistants-page">
        <div className="loading-spinner">Loading assistants…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="manage-assistants-page">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="manage-assistants-page">
      <div className="manage-assistants-container">
        <div className="page-header">
          <h1 className="page-title">Manage Assistants</h1>
          <button className="back-btn" onClick={handleBack}>
            Back to Dashboard
          </button>
        </div>

        {assistants.length === 0 ? (
          <div className="no-assistants">
            <p>No assistants found.</p>
          </div>
        ) : (
          <div className="assistants-table-container">
            <table className="assistants-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Join Date</th>
                  <th>Last Login</th>
                  <th>Books Processed</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {assistants.map((assistant) => (
                  <tr
                    key={assistant.id}
                    className={assistant.status === "stopped" ? "stopped" : ""}
                  >
                    <td>
                      {assistant.firstName} {assistant.lastName}
                    </td>
                    <td>{assistant.username}</td>
                    <td>{assistant.email}</td>
                    <td>{assistant.phoneNumber}</td>
                    <td>
                      <span
                        className={`status-badge ${assistant.status}`}
                      >
                        {assistant.status}
                      </span>
                    </td>
                    <td>{assistant.joinDate}</td>
                    <td>{assistant.lastLogin}</td>
                    <td>{assistant.booksProcessed}</td>
                    <td className="actions-cell">
                      <button
                        className={`action-btn ${
                          assistant.status === "active"
                            ? "stop-btn"
                            : "activate-btn"
                        }`}
                        onClick={() => handleStop(assistant.id)}
                      >
                        {assistant.status === "active" ? "Stop" : "Activate"}
                      </button>
                      <button
                        className="action-btn remove-btn"
                        onClick={() => handleRemove(assistant.id)}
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

export default ManageAssistants;