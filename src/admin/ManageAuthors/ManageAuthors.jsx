// admin/ManageAuthors.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ManageAuthors.css';

const ManageAuthors = () => {
  const navigate = useNavigate();
  
  // Sample data - in a real app, this would come from an API
  const [authors, setAuthors] = useState([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      phoneNumber: '+1 (555) 123-4567',
      joinDate: '2023-01-15',
      status: 'active', // 'active' or 'stopped'
      booksWritten: 5,
      totalLikes: 1245,
      books: [
        { id: 101, title: 'The Mystery of the Lost Key', likes: 425 },
        { id: 102, title: 'Secrets of the Ocean', likes: 320 },
        { id: 103, title: 'Mountain Adventures', likes: 280 },
        { id: 104, title: 'Desert Mirage', likes: 150 },
        { id: 105, title: 'Forest Whispers', likes: 70 }
      ]
    },
    {
      id: 2,
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.johnson@example.com',
      phoneNumber: '+1 (555) 987-6543',
      joinDate: '2023-02-20',
      status: 'active',
      booksWritten: 3,
      totalLikes: 876,
      books: [
        { id: 201, title: 'Beyond the Stars', likes: 420 },
        { id: 202, title: 'Galactic Explorers', likes: 310 },
        { id: 203, title: 'Space Odyssey', likes: 146 }
      ]
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Williams',
      email: 'michael.williams@example.com',
      phoneNumber: '+1 (555) 456-7890',
      joinDate: '2023-03-10',
      status: 'stopped',
      booksWritten: 4,
      totalLikes: 654,
      books: [
        { id: 301, title: 'The Art of Cooking', likes: 280 },
        { id: 302, title: 'Culinary Delights', likes: 190 },
        { id: 303, title: 'Master Chef Secrets', likes: 120 },
        { id: 304, title: 'Home Cooking Guide', likes: 64 }
      ]
    },
    {
      id: 4,
      firstName: 'Sarah',
      lastName: 'Davis',
      email: 'sarah.davis@example.com',
      phoneNumber: '+1 (555) 234-5678',
      joinDate: '2023-04-05',
      status: 'active',
      booksWritten: 6,
      totalLikes: 1523,
      books: [
        { id: 401, title: 'Historical Events of the 20th Century', likes: 520 },
        { id: 402, title: 'Ancient Civilizations', likes: 380 },
        { id: 403, title: 'World Wars', likes: 310 },
        { id: 404, title: 'Renaissance Art', likes: 180 },
        { id: 405, title: 'Medieval Times', likes: 98 },
        { id: 406, title: 'Modern History', likes: 35 }
      ]
    },
    {
      id: 5,
      firstName: 'Robert',
      lastName: 'Brown',
      email: 'robert.brown@example.com',
      phoneNumber: '+1 (555) 876-5432',
      joinDate: '2023-05-12',
      status: 'active',
      booksWritten: 2,
      totalLikes: 432,
      books: [
        { id: 501, title: 'Programming Fundamentals', likes: 320 },
        { id: 502, title: 'Advanced Algorithms', likes: 112 }
      ]
    }
  ]);

  const [expandedAuthorId, setExpandedAuthorId] = useState(null);

  const toggleAuthorDetails = (authorId) => {
    setExpandedAuthorId(expandedAuthorId === authorId ? null : authorId);
  };

  const handleStop = (id) => {
    setAuthors(authors.map(author => 
      author.id === id 
        ? { ...author, status: author.status === 'active' ? 'stopped' : 'active' } 
        : author
    ));
    
    // In a real app, this would make an API call to update the status
    console.log(`Toggled status for author ${id}`);
  };

  const handleRemove = (id) => {
    if (window.confirm('Are you sure you want to remove this author? This action cannot be undone.')) {
      setAuthors(authors.filter(author => author.id !== id));
      
      // In a real app, this would make an API call to remove the author
      console.log(`Removed author ${id}`);
    }
  };

  const handleBack = () => {
    navigate('/admin-dashboard');
  };

  return (
    <div className="manage-authors-page">
      <div className="manage-authors-container">
        <div className="page-header">
          <h1 className="page-title">Manage Authors</h1>
          <button className="back-btn" onClick={handleBack}>
            &larr; Back to Dashboard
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
                      className={`author-row ${author.status === 'stopped' ? 'stopped' : ''} ${expandedAuthorId === author.id ? 'expanded' : ''}`}
                      onClick={() => toggleAuthorDetails(author.id)}
                    >
                      <td className="author-info">
                        <div className="author-name">{author.firstName} {author.lastName}</div>
                        <div className="author-join-date">Joined: {author.joinDate}</div>
                      </td>
                      <td>{author.email}</td>
                      <td>{author.phoneNumber}</td>
                      <td>{author.booksWritten}</td>
                      <td>{author.totalLikes}</td>
                      <td>
                        <span className={`status-badge ${author.status}`}>
                          {author.status}
                        </span>
                      </td>
                      <td className="actions-cell" onClick={(e) => e.stopPropagation()}>
                        <button 
                          className={`action-btn ${author.status === 'active' ? 'stop-btn' : 'activate-btn'}`}
                          onClick={() => handleStop(author.id)}
                        >
                          {author.status === 'active' ? 'Stop' : 'Activate'}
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
                                      <span className="book-title">{book.title}</span>
                                      <span className="book-likes">{book.likes} likes</span>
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
