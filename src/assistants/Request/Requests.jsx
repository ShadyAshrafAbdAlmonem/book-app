// assistants/Request/Requests.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Requests.css';

const Requests = () => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      authorName: 'John Smith',
      email: 'john.smith@example.com',
      phoneNumber: '+1 (555) 123-4567',
      bookName: 'The Mystery of the Lost Key',
      bookType: 'Mystery',
      pageCount: 320,
      description: 'A thrilling mystery novel that follows detective Sarah as she uncovers the secrets behind a series of mysterious disappearances in a small coastal town.',
      fileUrl: '/files/the-mystery-of-the-lost-key.pdf'
    },
    {
      id: 2,
      authorName: 'Emily Johnson',
      email: 'emily.johnson@example.com',
      phoneNumber: '+1 (555) 987-6543',
      bookName: 'Beyond the Stars',
      bookType: 'Science Fiction',
      pageCount: 450,
      description: 'An epic space adventure that explores the boundaries of human exploration and the mysteries of the universe.',
      fileUrl: '/files/beyond-the-stars.pdf'
    },
    {
      id: 3,
      authorName: 'Michael Williams',
      email: 'michael.williams@example.com',
      phoneNumber: '+1 (555) 456-7890',
      bookName: 'The Art of Cooking',
      bookType: 'Cookbook',
      pageCount: 280,
      description: 'A comprehensive guide to culinary arts featuring recipes from around the world and techniques for both beginners and professional chefs.',
      fileUrl: '/files/the-art-of-cooking.pdf'
    },
    {
      id: 4,
      authorName: 'Sarah Davis',
      email: 'sarah.davis@example.com',
      phoneNumber: '+1 (555) 234-5678',
      bookName: 'Historical Events of the 20th Century',
      bookType: 'History',
      pageCount: 520,
      description: 'An in-depth analysis of the major events that shaped the 20th century and their impact on modern society.',
      fileUrl: '/files/historical-events.pdf'
    },
    {
      id: 5,
      authorName: 'Robert Brown',
      email: 'robert.brown@example.com',
      phoneNumber: '+1 (555) 876-5432',
      bookName: 'Programming Fundamentals',
      bookType: 'Education',
      pageCount: 380,
      description: 'A comprehensive introduction to programming concepts and practices suitable for beginners and intermediate learners.',
      fileUrl: '/files/programming-fundamentals.pdf'
    }
  ]);

  const navigate = useNavigate();

  const handleAccept = (id) => {
    setRequests(requests.filter(request => request.id !== id));
    console.log(`Request ${id} accepted`);
  };

  const handleReject = (id) => {
    setRequests(requests.filter(request => request.id !== id));
    console.log(`Request ${id} rejected`);
  };

  const handleClick = (request) => {
    // Navigate to detail page and pass the book data
    navigate(`/bookDetail/${request.id}`, { state: { book: request } });
  };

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
              <div className="request-actions" onClick={(e) => e.stopPropagation()}>
                <button 
                  className="action-btn accept-btn"
                  onClick={() => handleAccept(request.id)}
                >
                  Accept
                </button>
                <button 
                  className="action-btn reject-btn"
                  onClick={() => handleReject(request.id)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Requests;
