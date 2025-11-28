import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import RejectReasonDialog from "../../../components/RejectReasonDialog/RejectReasonDialog";
import { fetchAuthorRequests } from "../../../api/authorRequests/authorRequests"; 
import "./Requests.css";

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    const loadRequests = async () => {
      try {
        const data = await fetchAuthorRequests();
        setRequests(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load author requests.");
      } finally {
        setLoading(false);
      }
    };

    loadRequests();
  }, []);

  const handleAccept = (id) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
    alert(`Book request ${id} has been accepted.`);
  };

  const handleDialogSubmit = (reason) => {
    if (selectedRequest) {
      console.log(
        `Request ${selectedRequest.id} rejected. Reason: ${reason}`
      );
      setRequests((prev) =>
        prev.filter((r) => r.id !== selectedRequest.id)
      );
    }
    setIsDialogOpen(false);
    setSelectedRequest(null);
  };

  const handleRejectClick = (request) => {
    setSelectedRequest(request);
    setIsDialogOpen(true);
  };

  const handleClick = (request) => {
    navigate(`/bookDetail/${request.id}`, { state: { book: request } });
  };


  if (loading) {
    return (
      <div className="requests-page">
        <div className="loading-spinner">Loading requests…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="requests-page">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="requests-page">
      <h1 className="page-title">Author Requests</h1>

      {requests.length === 0 ? (
        <div className="no-requests">
          <p>No pending requests at the moment.</p>
        </div>
      ) : (
        <div className="requests-container">
          {requests.map((request) => (
            <div
              key={request.id}
              className="request-card clickable"
              onClick={() => handleClick(request)}
            >
              <div className="request-info">
                <div className="info-item">
                  <span className="info-label">Author:</span>
                  <span className="info-value">{request.authorName}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{request.email}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Phone:</span>
                  <span className="info-value">{request.phoneNumber}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Book:</span>
                  <span className="info-value">{request.bookName}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Type:</span>
                  <span className="info-value">{request.bookType}</span>
                </div>
              </div>

              <div
                className="request-actions"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="action-btn accept-btn"
                  onClick={() => handleAccept(request.id)}
                >
                  Accept
                </button>
                <button
                  className="action-btn reject-btn"
                  onClick={() => handleRejectClick(request)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <RejectReasonDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          setSelectedRequest(null);
        }}
        onSubmit={handleDialogSubmit}
      />
    </div>
  );
};

export default Requests;