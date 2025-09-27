import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/common/Header';

const HomePage = () => {
  return (
    <div className="screen-container">
      <Header />
      <div className="main-content">
        <h1>Bus Tracking App</h1>
        <div className="form-container">
          <Link to="/login" className="btn btn-primary" style={{ marginBottom: '10px' }}>
            Login
          </Link>
          <p style={{ margin: '10px 0', color: '#ccc' }}>OR</p>
          <Link to="/signup" className="btn btn-primary">
            Sign up
          </Link>
          <p style={{ marginTop: '20px', fontSize: '0.9rem' }}>
            signup if you don't have an account?
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;