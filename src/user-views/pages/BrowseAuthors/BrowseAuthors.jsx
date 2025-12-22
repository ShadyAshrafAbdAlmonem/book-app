import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./BrowseAuthors.css";

import { mockAuthors } from "../../../constants/mockAuthors";

const BrowseAuthors = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");


  useEffect(() => {
    const loadAuthors = async () => {
      try {

        const data = mockAuthors;

        setAuthors(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadAuthors();
  }, []);


  const filteredAuthors = authors.filter(
    (author) =>
      author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      author.bio.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };


  if (loading) {
    return (
      <div className="browse-authors-container page-container">
        <div className="loading-spinner">Loading authors…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="browse-authors-container page-container">
        <div className="error-message">{error}</div>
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
            {filteredAuthors.map((author) => (
              <div key={author.id} className="author-card">
                <div className="author-image">
                  <img src={author.profileImage} alt={author.name} />
                </div>
                <div className="author-info">
                  <h3>{author.name}</h3>
                  <p className="author-bio">{author.bio}</p>
                  <div className="author-stats">
                    <span className="stat">{author.booksCount} Books</span>
                    <span className="stat">
                      Joined {formatDate(author.joinDate)}
                    </span>
                  </div>
                  <Link
                    to={`/user/${author.id}`}
                    className="view-profile-btn"
                  >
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