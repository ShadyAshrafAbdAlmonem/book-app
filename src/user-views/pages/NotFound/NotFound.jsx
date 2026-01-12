// src/user-views/pages/NotFound/NotFoundPage.jsx
import React from 'react';

const NotFoundPage = () => {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '2rem',
    }}>
      <h1 style={{ fontSize: '5rem', margin: '0', color: '#e74c3c' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ fontSize: '1.3rem', margin: '1.5rem 0' }}>
        Sorry, the page you're looking for doesn't exist.
      </p>
      <a 
        href="/home" 
        style={{
          padding: '12px 28px',
          background: '#3498db',
          color: 'white',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: '500',
        }}
      >
        Go to Home
      </a>
    </div>
  );
};

export default NotFoundPage;