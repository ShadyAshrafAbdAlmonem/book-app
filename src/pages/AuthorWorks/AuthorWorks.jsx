import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './AuthorWorksStyle.css';

const AuthorWorks = () => {
  const { authorId } = useParams();
  const navigate = useNavigate();
  
  const [author, setAuthor] = useState(null);
  
  const [books, setBooks] = useState([]);
  
  const [loading, setLoading] = useState(true);
  
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchAuthorData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`https://localhost:5000/api/authors/${authorId}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch author data: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        
        if (data) {
          setAuthor({
            id: data.id,
            name: data.name,
            bio: data.bio,
            joinDate: data.joinDate,
            profileImage: data.profileImage || `https://picsum.photos/seed/${authorId}`
          });
          
          setBooks(data.books || []);
        } else {
          setAuthor(null);
          setBooks([]);
        }
      } catch (err) {
        console.error('Error fetching author data:', err);
        setError(err.message);
        
        try {
          const fallbackResponse = await fetch('/mockData.json');
          
          if (fallbackResponse.ok) {
            const fallbackData = await fallbackResponse.json();
            const authorData = fallbackData.authors[authorId];
            
            if (authorData) {
              setAuthor({
                id: authorData.id,
                name: authorData.name,
                bio: authorData.bio,
                joinDate: authorData.joinDate,
                profileImage: authorData.profileImage
              });
              
              setBooks(authorData.books);
            } else {
              setAuthor(null);
              setBooks([]);
            }
          } else {
            setAuthor(null);
            setBooks([]);
          }
        } catch (fallbackErr) {
          console.error('Fallback data fetch also failed:', fallbackErr);
          setAuthor(null);
          setBooks([]);
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchAuthorData();
  }, [authorId]);
  
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  const handleBookClick = (bookId) => {
    navigate(`/book/${bookId}`);
  };
  
  // Handle back button
  const handleBack = () => {
    navigate(-1);
  };
  
  if (loading) {
    return (
      <div className="author-works-container page-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="author-works-container page-container">
        <div className="author-works-card">
          <button className="back-button" onClick={handleBack}>
            &larr; Back
          </button>
          <div className="error-message">
            <p>Error loading author data: {error}</p>
            <p>Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }
  
  if (!author) {
    return (
      <div className="author-works-container page-container">
        <div className="author-works-card">
          <button className="back-button" onClick={handleBack}>
            &larr; Back
          </button>
          <div className="no-author-message">
            <p>Author not found.</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="author-works-container page-container">
      <div className="author-works-card">
        <div className="author-header">
          <button className="back-button" onClick={handleBack}>
            &larr; Back
          </button>
          
          <div className="author-info">
            <div className="author-image">
              <img src={author.profileImage} alt={author.name} />
            </div>
            <div className="author-details">
              <h1>{author.name}</h1>
              <p className="author-bio">{author.bio}</p>
              <p className="author-join-date">Member since: {formatDate(author.joinDate)}</p>
            </div>
          </div>
        </div>
        
        <div className="books-section">
          <h2>Author's Works</h2>
          
          <div className="books-table-container">
            <table className="books-table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Publication Date</th>
                  <th>Fans</th>
                  <th>Buyers</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                {books.map(book => (
                  <tr key={book.id}>
                    <td className="book-title">
                      <Link to={`/book/${book.id}`} className="book-link">
                        {book.title}
                      </Link>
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
              <p>No books found for this author.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorWorks;
