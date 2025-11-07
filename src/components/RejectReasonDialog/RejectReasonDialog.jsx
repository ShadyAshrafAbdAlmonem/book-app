import React, { useState } from 'react';
import './RejectReasonDialog.css';

const RejectReasonDialog = ({ isOpen, onClose, onSubmit }) => {
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (reason.trim() === '') {
      alert('Please provide a reason for rejection.');
      return;
    }
    onSubmit(reason);
    setReason('');
  };

  return (
    <div className="dialog-overlay">
      <div className="dialog-container">
        <h2>Reject Book</h2>
        <textarea
          className="dialog-textarea"
          placeholder="Please write your reason for rejecting this book..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
        <div className="dialog-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="submit-btn" onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
};

export default RejectReasonDialog;
