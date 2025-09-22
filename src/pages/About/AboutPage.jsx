import React from 'react';
import './aboutStyle.css';

const AboutPage = () => {
  return (
    <div className="about-container page-container">
      <div className="about-card">
        <h1>About Us</h1>
        
        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            Welcome to our bookstore! We started with a simple idea: to create a place where book lovers 
            could discover, read, and share their favorite stories. What began as a small local bookstore 
            has grown into a community of readers from all around the world.
          </p>
          <p>
            Founded in 2023, our mission has always been to connect people with the books they'll love. 
            We believe in the power of reading to transform lives, broaden horizons, and bring people together.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            Our mission is to make reading accessible and enjoyable for everyone. We strive to:
          </p>
          <ul>
            <li>Provide a wide selection of books across all genres</li>
            <li>Support both established and emerging authors</li>
            <li>Create a welcoming community for book enthusiasts</li>
            <li>Promote literacy and education in underserved communities</li>
            <li>Offer personalized recommendations to help readers find their next favorite book</li>
          </ul>
        </div>
        
        <div className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>Diversity</h3>
              <p>We celebrate diverse voices and stories from all backgrounds and perspectives.</p>
            </div>
            <div className="value-item">
              <h3>Accessibility</h3>
              <p>We believe everyone should have access to great books, regardless of location or circumstance.</p>
            </div>
            <div className="value-item">
              <h3>Community</h3>
              <p>We foster connections between readers, authors, and book lovers everywhere.</p>
            </div>
            <div className="value-item">
              <h3>Innovation</h3>
              <p>We embrace new technologies and ideas to enhance the reading experience.</p>
            </div>
          </div>
        </div>
        
        <div className="about-section">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">JD</div>
              </div>
              <h3>Jane Doe</h3>
              <p>Founder & CEO</p>
              <p>Jane is a lifelong reader with a passion for connecting people with stories that matter.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">JS</div>
              </div>
              <h3>John Smith</h3>
              <p>Head of Curation</p>
              <p>John has spent over a decade discovering hidden literary gems and bestsellers alike.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">AJ</div>
              </div>
              <h3>Alex Johnson</h3>
              <p>Community Manager</p>
              <p>Alex brings readers together through book clubs, author events, and online discussions.</p>
            </div>
          </div>
        </div>
        
        <div className="about-section">
          <h2>Contact Us</h2>
          <p>
            We'd love to hear from you! Whether you have a question, suggestion, or just want to talk books, 
            feel free to reach out to us at:
          </p>
          <p>Email: contact@ourbookstore.com</p>
          <p>Phone: (123) 456-7890</p>
          <p>Address: 123 Book Street, Reading City, RC 12345</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
