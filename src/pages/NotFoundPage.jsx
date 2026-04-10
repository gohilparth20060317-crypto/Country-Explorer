import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';
const NotFoundPage = () => {
  return (
    <div className="container">
      <div className="error-page">
        <div className="error-code">404</div>
        <h2>Lost in the world?</h2>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '24px', display: 'inline-block' }}>
          🌍 Explore Countries
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;