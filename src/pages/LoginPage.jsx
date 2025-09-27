// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/common/Header';
import axios from 'axios';
import './../App.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8081/api/users/login', {
        username,
        password,
      });
      if (response.data.includes("Login successful")) {
        localStorage.setItem('isLoggedIn', 'true');
        
        // Check if there is a redirection state from the search page
        if (location.state && location.state.from === '/search' && location.state.searchQuery) {
          const { startLocation, endLocation, majorCity } = location.state.searchQuery;
          navigate(`/search-results?start=${startLocation}&end=${endLocation}&city=${majorCity}`, { replace: true });
        } else {
          // Default redirection if no specific path is given
          navigate('/search', { replace: true });
        }
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="screen-container login-page-container">
      <Header showBackButton={true} />
      <div className="main-content">
        <h2>Login to continue</h2>
        <form className="form-container" onSubmit={handleSubmit}>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;