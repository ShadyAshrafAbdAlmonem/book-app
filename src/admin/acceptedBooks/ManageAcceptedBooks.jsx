// admin/ManageAcceptedBooks.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ManageAcceptedBooks.css';

const ManageAcceptedBooks = () => {
  const navigate = useNavigate();
  
  // Sample data - in a real app, this would come from an API
  const [books, setBooks] = useState([
    {
      id: 1,
      title: 'The Mystery of the Lost Key',
      authorName: 'John Smith',
      authorEmail: 'john.smith@example.com',
      acceptanceDate: '2023-05-15',
      pageCount: 320,
      status: 'active', // 'active' or 'stopped'
      salesCount: 245,
      genre: 'Mystery'
    },
    {
      id: 2,
      title: 'Beyond the Stars',
      authorName: 'Emily Johnson',
      authorEmail: 'emily.johnson@example.com',
      acceptanceDate: '2023-06-20',
      pageCount: 450,
      status: 'active',
      salesCount: 312,
      genre: 'Science Fiction'
    },
    {
      id: 3,
      title: 'The Art of Cooking',
      authorName: 'Michael Williams',
      authorEmail: 'michael.williams@example.com',
      acceptanceDate: '2023-07-10',
      pageCount: 280,
      status: 'stopped',
      salesCount: 178,
      genre: 'Cookbook'
    },
    {
      id: 4,
      title: 'Historical Events of the 20th Century',
      authorName: 'Sarah Davis',
      authorEmail: 'sarah.davis@example.com',
      acceptanceDate: '2023-08-05',
      pageCount: 520,
      status: 'active',
      salesCount: 421,
      genre: 'History'
    },
    {
      id: 5,
      title: 'Programming Fundamentals',
      authorName: 'Robert Brown',
      authorEmail: 'robert.brown@example.com',
      acceptanceDate: '2023-09-12',
      pageCount: 380,
      status: 'active',
      salesCount: 267,
      genre: 'Education'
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
          <h1 className="page-title">Manage Accepted Books</h1>
          <button className="back-btn" onClick={handleBack}>
            &larr; Back to Dashboard
          </button>
        </div>
        
        {books.length === 0 ? (
          <div className="no-books">
            <p>No accepted books found.</p>
          </div>
        ) : (
          <div className="books-table-container">
            <table className="books-table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Author</th>
                  <th>Acceptance Date</th>
                  <th>Pages</th>
                  <th>Genre</th>
                  <th>Sales</th>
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
                    <td>{book.acceptanceDate}</td>
                    <td>{book.pageCount}</td>
                    <td>{book.genre}</td>
                    <td>{book.salesCount}</td>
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

export default ManageAcceptedBooks;
