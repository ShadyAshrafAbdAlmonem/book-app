// admin/ManageRejectedBooks.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ManageRejectedBooks.css';

const ManageRejectedBooks = () => {
  const navigate = useNavigate();
  
  // Sample data - in a real app, this would come from an API
  const [books, setBooks] = useState([
    {
      id: 1,
      title: 'The Lost Kingdom',
      authorName: 'David Wilson',
      authorEmail: 'david.wilson@example.com',
      rejectionDate: '2023-05-15',
      pageCount: 280,
      status: 'active', // 'active' or 'stopped'
      rejectionReason: 'Inappropriate content',
      genre: 'Fantasy'
    },
    {
      id: 2,
      title: 'Cooking Made Simple',
      authorName: 'Jennifer Martinez',
      authorEmail: 'jennifer.martinez@example.com',
      rejectionDate: '2023-06-20',
      pageCount: 150,
      status: 'active',
      rejectionReason: 'Duplicate content',
      genre: 'Cookbook'
    },
    {
      id: 3,
      title: 'Advanced Physics',
      authorName: 'Thomas Anderson',
      authorEmail: 'thomas.anderson@example.com',
      rejectionDate: '2023-07-10',
      pageCount: 420,
      status: 'stopped',
      rejectionReason: 'Copyright infringement',
      genre: 'Education'
    },
    {
      id: 4,
      title: 'Mystery of the Old Mansion',
      authorName: 'Lisa Thompson',
      authorEmail: 'lisa.thompson@example.com',
      rejectionDate: '2023-08-05',
      pageCount: 320,
      status: 'active',
      rejectionReason: 'Poor quality content',
      genre: 'Mystery'
    },
    {
      id: 5,
      title: 'Digital Marketing Strategies',
      authorName: 'Richard Garcia',
      authorEmail: 'richard.garcia@example.com',
      rejectionDate: '2023-09-12',
      pageCount: 250,
      status: 'active',
      rejectionReason: 'Outdated information',
      genre: 'Business'
    }
  ]);

  const handleStop = (id) => {
    setBooks(books.map(book => 
      book.id === id 
        ? { ...book, status: book.status === 'active' ? 'stopped' : 'active' } 
        : book
    ));
    
    // In a real app, this would make an API call to update the status
    console.log(`Toggled status for book ${id}`);
  };

  const handleRemove = (id) => {
    if (window.confirm('Are you sure you want to remove this book? This action cannot be undone.')) {
      setBooks(books.filter(book => book.id !== id));
      
      // In a real app, this would make an API call to remove the book
      console.log(`Removed book ${id}`);
    }
  };

  const handleBack = () => {
    navigate('/admin-dashboard');
  };

  return (
    <div className="manage-books-page">
      <div className="manage-books-container">
        <div className="page-header">
          <h1 className="page-title">Manage Rejected Books</h1>
          <button className="back-btn" onClick={handleBack}>
            &larr; Back to Dashboard
          </button>
        </div>
        
        {books.length === 0 ? (
          <div className="no-books">
            <p>No rejected books found.</p>
          </div>
        ) : (
          <div className="books-table-container">
            <table className="books-table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Author</th>
                  <th>Rejection Date</th>
                  <th>Pages</th>
                  <th>Genre</th>
                  <th>Rejection Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id} className={book.status === 'stopped' ? 'stopped' : ''}>
                    <td className="book-title">{book.title}</td>
                    <td>
                      <div className="author-info">
                        <div className="author-name">{book.authorName}</div>
                        <div className="author-email">{book.authorEmail}</div>
                      </div>
                    </td>
                    <td>{book.rejectionDate}</td>
                    <td>{book.pageCount}</td>
                    <td>{book.genre}</td>
                    <td className="rejection-reason">{book.rejectionReason}</td>
                    <td>
                      <span className={`status-badge ${book.status}`}>
                        {book.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button 
                        className={`action-btn ${book.status === 'active' ? 'stop-btn' : 'activate-btn'}`}
                        onClick={() => handleStop(book.id)}
                      >
                        {book.status === 'active' ? 'Stop' : 'Activate'}
                      </button>
                      <button 
                        className="action-btn remove-btn"
                        onClick={() => handleRemove(book.id)}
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

export default ManageRejectedBooks;
