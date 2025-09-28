// admin/ManageAssistants.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ManageAssistants.css';

const ManageAssistants = () => {
  const navigate = useNavigate();
  
  // Sample data - in a real app, this would come from an API
  const [assistants, setAssistants] = useState([
    {
      id: 1,
      username: 'assistant1',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      phoneNumber: '+1 (555) 123-4567',
      status: 'active', // 'active' or 'stopped'
      joinDate: '2023-01-15',
      lastLogin: '2023-11-10',
      booksProcessed: 142
    },
    {
      id: 2,
      username: 'assistant2',
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.johnson@example.com',
      phoneNumber: '+1 (555) 987-6543',
      status: 'active',
      joinDate: '2023-02-20',
      lastLogin: '2023-11-09',
      booksProcessed: 98
    },
    {
      id: 3,
      username: 'assistant3',
      firstName: 'Michael',
      lastName: 'Williams',
      email: 'michael.williams@example.com',
      phoneNumber: '+1 (555) 456-7890',
      status: 'stopped',
      joinDate: '2023-03-10',
      lastLogin: '2023-10-25',
      booksProcessed: 76
    },
    {
      id: 4,
      username: 'assistant4',
      firstName: 'Sarah',
      lastName: 'Davis',
      email: 'sarah.davis@example.com',
      phoneNumber: '+1 (555) 234-5678',
      status: 'active',
      joinDate: '2023-04-05',
      lastLogin: '2023-11-08',
      booksProcessed: 115
    },
    {
      id: 5,
      username: 'assistant5',
      firstName: 'Robert',
      lastName: 'Brown',
      email: 'robert.brown@example.com',
      phoneNumber: '+1 (555) 876-5432',
      status: 'active',
      joinDate: '2023-05-12',
      lastLogin: '2023-11-07',
      booksProcessed: 63
    }
  ]);

  const handleStop = (id) => {
    setAssistants(assistants.map(assistant => 
      assistant.id === id 
        ? { ...assistant, status: assistant.status === 'active' ? 'stopped' : 'active' } 
        : assistant
    ));
    
    // In a real app, this would make an API call to update the status
    console.log(`Toggled status for assistant ${id}`);
  };

  const handleRemove = (id) => {
    if (window.confirm('Are you sure you want to remove this assistant? This action cannot be undone.')) {
      setAssistants(assistants.filter(assistant => assistant.id !== id));
      
      // In a real app, this would make an API call to remove the assistant
      console.log(`Removed assistant ${id}`);
    }
  };

  const handleBack = () => {
    navigate('/admin-dashboard');
  };

  return (
    <div className="manage-assistants-page">
      <div className="manage-assistants-container">
        <div className="page-header">
          <h1 className="page-title">Manage Assistants</h1>
          <button className="back-btn" onClick={handleBack}>
            &larr; Back to Dashboard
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
                  <tr key={assistant.id} className={assistant.status === 'stopped' ? 'stopped' : ''}>
                    <td>{assistant.firstName} {assistant.lastName}</td>
                    <td>{assistant.username}</td>
                    <td>{assistant.email}</td>
                    <td>{assistant.phoneNumber}</td>
                    <td>
                      <span className={`status-badge ${assistant.status}`}>
                        {assistant.status}
                      </span>
                    </td>
                    <td>{assistant.joinDate}</td>
                    <td>{assistant.lastLogin}</td>
                    <td>{assistant.booksProcessed}</td>
                    <td className="actions-cell">
                      <button 
                        className={`action-btn ${assistant.status === 'active' ? 'stop-btn' : 'activate-btn'}`}
                        onClick={() => handleStop(assistant.id)}
                      >
                        {assistant.status === 'active' ? 'Stop' : 'Activate'}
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
