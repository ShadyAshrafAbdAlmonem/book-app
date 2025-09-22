import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './BrowseAuthors.css';

const BrowseAuthors = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock data for demonstration (in a real app, this would come from an API)
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockAuthors = [
        { 
          id: '1', 
          name: 'John Author', 
          bio: 'Fantasy and science fiction writer with 5 published books.',
          booksCount: 5,
          joinDate: '2020-03-15',
          profileImage: 'https://picsum.photos/seed/author1/200/200.jpg'
        },
        { 
          id: '2', 
          name: 'Jane Writer', 
          bio: 'Romance novelist known for her contemporary love stories.',
          booksCount: 8,
          joinDate: '2019-07-22',
          profileImage: 'https://picsum.photos/seed/author2/200/200.jpg'
        },
        { 
          id: '3', 
          name: 'Bob Novelist', 
          bio: 'Mystery and thriller writer with a series of best-selling novels.',
          booksCount: 12,
          joinDate: '2018-11-05',
          profileImage: 'https://picsum.photos/seed/author3/200/200.jpg'
        },
        { 
          id: '4', 
          name: 'Alice Storyteller', 
          bio: 'Children\'s book author and illustrator.',
          booksCount: 7,
          joinDate: '2021-01-30',
          profileImage: 'https://picsum.photos/seed/author4/200/200.jpg'
        },
        { 
          id: '5', 
          name: 'Charlie Wordsmith', 
          bio: 'Historical fiction writer with a focus on medieval Europe.',
          booksCount: 4,
          joinDate: '2020-09-12',
          profileImage: 'https://picsum.photos/seed/author5/200/200.jpg'
        }
      ];
      
      setAuthors(mockAuthors);
      setLoading(false);
    }, 800); // Simulate network delay
  }, []);
  
  // Filter authors based on search term
  const filteredAuthors = authors.filter(author =>
    author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    author.bio.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  if (loading) {
    return (
      <div className="browse-authors-container page-container">
        <div className="loading-spinner">Loading authors...</div>
      </div>
    );
  }
  
  return (
    <div className="browse-authors-container page-container">
      <div className="browse-authors-card">
        <div className="page-header">
          <h1>Browse Authors</h1>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search authors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        
        {filteredAuthors.length === 0 ? (
          <div className="no-results">
            <p>No authors found matching your search.</p>
          </div>
        ) : (
          <div className="authors-grid">
            {filteredAuthors.map(author => (
              <div key={author.id} className="author-card">
                <div className="author-image">
                  <img src={author.profileImage} alt={author.name} />
                </div>
                <div className="author-info">
                  <h3>{author.name}</h3>
                  <p className="author-bio">{author.bio}</p>
                  <div className="author-stats">
                    <span className="stat">{author.booksCount} Books</span>
                    <span className="stat">Joined {formatDate(author.joinDate)}</span>
                  </div>
                  <Link to={`/user/${author.id}`} className="view-profile-btn">
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseAuthors;
