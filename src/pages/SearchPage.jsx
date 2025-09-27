// src/pages/SearchPage.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';

const SearchPage = () => {
  const [startLocation, setStartLocation] = useState('');
  const [endLocation, setEndLocation] = useState('');
  const [majorCity, setMajorCity] = useState('');
  const navigate = useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (isLoggedIn === 'true') {
      // If logged in, proceed to search results
      navigate(`/search-results?start=${startLocation}&end=${endLocation}&city=${majorCity}`);
    } else {
      // If not logged in, redirect to login page with the search query
      navigate('/login', {
        state: { 
          from: '/search', 
          searchQuery: { startLocation, endLocation, majorCity } 
        }
      });
    }
  };

  return (
    <div className="screen-container">
      <Header title="Search for a bus" showBackButton={true} />
      <div className="main-content">
        <h2>Find your Bus Route</h2>
        <form className="search-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Major City</label>
            <input
              type="text"
              placeholder="Enter Major City"
              value={majorCity}
              onChange={(e) => setMajorCity(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Start Location</label>
            <input
              type="text"
              placeholder="Enter start location"
              value={startLocation}
              onChange={(e) => setStartLocation(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>End Location</label>
            <input
              type="text"
              placeholder="Enter destination location"
              value={endLocation}
              onChange={(e) => setEndLocation(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default SearchPage;