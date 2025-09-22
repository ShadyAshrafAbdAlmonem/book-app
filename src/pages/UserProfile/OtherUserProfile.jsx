import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserProfile.css';

const UserProfile = () => {
  const navigate = useNavigate();
  
  // User data state
  const [user, setUser] = useState(null);
  
  // User's books data state
  const [books, setBooks] = useState([]);
  
  // Loading state
  const [loading, setLoading] = useState(true);
  
  // Mock data for demonstration (in a real app, this would come from an API)
  useEffect(() => {
    // Simulate API call to get user data
    setTimeout(() => {
      // Mock user data
      const mockUser = {
        id: '1',
        name: 'John Author',
        email: 'john.author@example.com',
        bio: 'Passionate writer and storyteller. Love to create worlds that readers can get lost in.',
        joinDate: '2020-03-15',
        profileImage: 'https://picsum.photos/seed/user1/200/200.jpg'
      };
      
      // Mock books data by this user
      const mockBooks = [
        {
          id: '101',
          title: 'The Mystery of the Lost Kingdom',
          publishDate: '2021-05-20',
          fans: 125000,
          buyers: 450000,
          comments: 8200,
          status: 'Published'
        },
        {
          id: '102',
          title: 'Beyond the Horizon',
          publishDate: '2022-01-15',
          fans: 98000,
          buyers: 320000,
          comments: 5600,
          status: 'Published'
        },
        {
          id: '103',
          title: 'Shadows of the Past',
          publishDate: '2023-03-10',
          fans: 75000,
          buyers: 210000,
          comments: 3400,
          status: 'Published'
        },
        {
          id: '104',
          title: 'The Silent Echo',
          publishDate: null,
          fans: 0,
          buyers: 0,
          comments: 0,
          status: 'Draft'
        }
      ];
      
      setUser(mockUser);
      setBooks(mockBooks);
      setLoading(false);
    }, 800); // Simulate network delay
  }, []);
  
  // Format numbers with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Handle book click
  const handleBookClick = (bookId) => {
    navigate(`/book/${bookId}`);
  };
  
  // Handle upload new book
  const handleUploadBook = () => {
    navigate('/upload-book');
  };
  
  if (loading) {
    return (
      <div className="user-profile-container page-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }
  
  return (
    <div className="user-profile-container page-container">
      <div className="user-profile-card">
        <div className="profile-header">
          <div className="profile-info">
            <div className="profile-image">
              <img src={user.profileImage} alt={user.name} />
            </div>
            <div className="profile-details">
              <h1>{user.name}</h1>
              <p className="profile-email">{user.email}</p>
              <p className="profile-bio">{user.bio}</p>
              <p className="profile-join-date">Member since: {formatDate(user.joinDate)}</p>
            </div>
          </div>
          
          <div className="profile-actions">
            <button className="btn-primary" onClick={handleUploadBook}>
              Upload New Book
            </button>
          </div>
        </div>
        
        <div className="books-section">
          <div className="section-header">
            <h2>My Works</h2>
            <div className="stats-summary">
              <div className="stat-item">
                <span className="stat-value">{books.length}</span>
                <span className="stat-label">Books</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{formatNumber(books.reduce((sum, book) => sum + book.fans, 0))}</span>
                <span className="stat-label">Total Fans</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{formatNumber(books.reduce((sum, book) => sum + book.buyers, 0))}</span>
                <span className="stat-label">Total Buyers</span>
              </div>
            </div>
          </div>
          
          <div className="books-table-container">
            <table className="books-table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Status</th>
                  <th>Publication Date</th>
                  <th>Fans</th>
                  <th>Buyers</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                {books.map(book => (
                  <tr key={book.id} onClick={() => handleBookClick(book.id)}>
                    <td className="book-title">{book.title}</td>
                    <td>
                      <span className={`status-badge ${book.status.toLowerCase()}`}>
                        {book.status}
                      </span>
                    </td>
                    <td>{formatDate(book.publishDate)}</td>
                    <td>{formatNumber(book.fans)}</td>
                    <td>{formatNumber(book.buyers)}</td>
                    <td>{formatNumber(book.comments)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {books.length === 0 && (
            <div className="no-books-message">
              <p>You haven't published any books yet.</p>
              <button className="btn-primary" onClick={handleUploadBook}>
                Upload Your First Book
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
