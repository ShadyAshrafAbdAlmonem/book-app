import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './AuthorWorksStyle.css';

const AuthorWorks = () => {
  const { authorId } = useParams();
  const navigate = useNavigate();
  
  // Author data state
  const [author, setAuthor] = useState(null);
  
  // Author's books data state
  const [books, setBooks] = useState([]);
  
  // Loading state
  const [loading, setLoading] = useState(true);
  
  // Mock data for demonstration (in a real app, this would come from an API)
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      // Mock author data
      const mockAuthor = {
        id: authorId,
        name: authorId === '1' ? 'J.K. Rowling' : 'George Orwell',
        bio: authorId === '1' 
          ? 'British author, best known for the Harry Potter series.' 
          : 'English novelist and essayist, journalist and critic.',
        joinDate: authorId === '1' ? '2019-05-15' : '2018-11-22',
        profileImage: `https://picsum.photos/seed/${authorId}/200/200.jpg`
      };
      
      // Mock books data
      const mockBooks = authorId === '1' 
        ? [
            {
              id: '1',
              title: 'Harry Potter and the Philosopher\'s Stone',
              publishDate: '1997-06-26',
              fans: 2450000,
              buyers: 12000000,
              comments: 45000
            },
            {
              id: '2',
              title: 'Harry Potter and the Chamber of Secrets',
              publishDate: '1998-07-02',
              fans: 2300000,
              buyers: 11000000,
              comments: 38000
            },
            {
              id: '3',
              title: 'Harry Potter and the Prisoner of Azkaban',
              publishDate: '1999-07-08',
              fans: 2200000,
              buyers: 10500000,
              comments: 35000
            },
            {
              id: '4',
              title: 'Harry Potter and the Goblet of Fire',
              publishDate: '2000-07-08',
              fans: 2100000,
              buyers: 10000000,
              comments: 32000
            }
          ]
        : [
            {
              id: '5',
              title: 'Nineteen Eighty-Four',
              publishDate: '1949-06-08',
              fans: 1800000,
              buyers: 8500000,
              comments: 42000
            },
            {
              id: '6',
              title: 'Animal Farm',
              publishDate: '1945-08-17',
              fans: 1500000,
              buyers: 7000000,
              comments: 35000
            },
            {
              id: '7',
              title: 'Homage to Catalonia',
              publishDate: '1938-04-25',
              fans: 800000,
              buyers: 2500000,
              comments: 18000
            }
          ];
      
      setAuthor(mockAuthor);
      setBooks(mockBooks);
      setLoading(false);
    }, 800); // Simulate network delay
  }, [authorId]);
  
  // Format numbers with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Handle book click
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
