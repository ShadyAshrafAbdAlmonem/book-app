// admin/ManageUsers.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ManageUsers.css';

const ManageUsers = () => {
  const navigate = useNavigate();
  
  // Sample data - in a real app, this would come from an API
  const [users, setUsers] = useState([
    {
      id: 1,
      username: 'user1',
      firstName: 'James',
      lastName: 'Wilson',
      email: 'james.wilson@example.com',
      joinDate: '2023-01-15',
      status: 'active', // 'active' or 'stopped'
      purchasedBooks: [
        { id: 101, title: 'The Mystery of the Lost Key', purchaseDate: '2023-03-20' },
        { id: 102, title: 'Beyond the Stars', purchaseDate: '2023-05-12' }
      ],
      comments: [
        { id: 201, bookTitle: 'The Mystery of the Lost Key', content: 'Great book with an intriguing plot!', date: '2023-04-05' },
        { id: 202, bookTitle: 'Beyond the Stars', content: 'Fascinating sci-fi concepts, but the ending was predictable.', date: '2023-06-18' }
      ]
    },
    {
      id: 2,
      username: 'user2',
      firstName: 'Emma',
      lastName: 'Johnson',
      email: 'emma.johnson@example.com',
      joinDate: '2023-02-20',
      status: 'active',
      purchasedBooks: [
        { id: 103, title: 'The Art of Cooking', purchaseDate: '2023-04-10' }
      ],
      comments: [
        { id: 203, bookTitle: 'The Art of Cooking', content: 'The recipes are easy to follow and delicious!', date: '2023-05-22' }
      ]
    },
    {
      id: 3,
      username: 'user3',
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael.brown@example.com',
      joinDate: '2023-03-10',
      status: 'stopped',
      purchasedBooks: [
        { id: 104, title: 'Historical Events of the 20th Century', purchaseDate: '2023-05-15' },
        { id: 105, title: 'Programming Fundamentals', purchaseDate: '2023-07-20' }
      ],
      comments: [
        { id: 204, bookTitle: 'Historical Events of the 20th Century', content: 'Very informative and well-researched.', date: '2023-06-10' },
        { id: 205, bookTitle: 'Programming Fundamentals', content: 'Great for beginners, but lacks advanced topics.', date: '2023-08-05' }
      ]
    },
    {
      id: 4,
      username: 'user4',
      firstName: 'Sophia',
      lastName: 'Davis',
      email: 'sophia.davis@example.com',
      joinDate: '2023-04-05',
      status: 'active',
      purchasedBooks: [
        { id: 106, title: 'Beyond the Stars', purchaseDate: '2023-06-12' },
        { id: 107, title: 'The Mystery of the Lost Key', purchaseDate: '2023-08-18' }
      ],
      comments: [
        { id: 206, bookTitle: 'Beyond the Stars', content: 'Mind-blowing concepts and vivid descriptions!', date: '2023-07-15' }
      ]
    },
    {
      id: 5,
      username: 'user5',
      firstName: 'William',
      lastName: 'Miller',
      email: 'william.miller@example.com',
      joinDate: '2023-05-12',
      status: 'active',
      purchasedBooks: [
        { id: 108, title: 'Programming Fundamentals', purchaseDate: '2023-07-25' }
      ],
      comments: [
        { id: 207, bookTitle: 'Programming Fundamentals', content: 'Comprehensive guide with practical examples.', date: '2023-08-30' }
      ]
    }
  ]);

  const [expandedUserId, setExpandedUserId] = useState(null);

  const toggleUserDetails = (userId) => {
    setExpandedUserId(expandedUserId === userId ? null : userId);
  };

  const handleStop = (id) => {
    setUsers(users.map(user => 
      user.id === id 
        ? { ...user, status: user.status === 'active' ? 'stopped' : 'active' } 
        : user
    ));
    
    // In a real app, this would make an API call to update the status
    console.log(`Toggled status for user ${id}`);
  };

  const handleRemove = (id) => {
    if (window.confirm('Are you sure you want to remove this user? This action cannot be undone.')) {
      setUsers(users.filter(user => user.id !== id));
      
      // In a real app, this would make an API call to remove the user
      console.log(`Removed user ${id}`);
    }
  };

  const handleBack = () => {
    navigate('/admin-dashboard');
  };

  return (
    <div className="manage-users-page">
      <div className="manage-users-container">
        <div className="page-header">
          <h1 className="page-title">Manage Users</h1>
          <button className="back-btn" onClick={handleBack}>
            &larr; Back to Dashboard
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
                      className={`user-row ${user.status === 'stopped' ? 'stopped' : ''} ${expandedUserId === user.id ? 'expanded' : ''}`}
                      onClick={() => toggleUserDetails(user.id)}
                    >
                      <td className="user-info">
                        <div className="user-name">{user.firstName} {user.lastName}</div>
                        <div className="user-username">@{user.username}</div>
                      </td>
                      <td>{user.email}</td>
                      <td>{user.joinDate}</td>
                      <td>
                        <span className={`status-badge ${user.status}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="actions-cell" onClick={(e) => e.stopPropagation()}>
                        <button 
                          className={`action-btn ${user.status === 'active' ? 'stop-btn' : 'activate-btn'}`}
                          onClick={() => handleStop(user.id)}
                        >
                          {user.status === 'active' ? 'Stop' : 'Activate'}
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
                                      <span className="book-title">{book.title}</span>
                                      <span className="purchase-date">Purchased on: {book.purchaseDate}</span>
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
                                        <span className="comment-book">{comment.bookTitle}</span>
                                        <span className="comment-date">{comment.date}</span>
                                      </div>
                                      <p className="comment-content">{comment.content}</p>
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
