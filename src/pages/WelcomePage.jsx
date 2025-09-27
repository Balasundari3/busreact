// src/pages/WelcomePage.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import welcomeImage from '../assets/image-removebg-preview.png'; 

const WelcomePage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/search');
  };

  return (
    <div className="screen-container welcome-page-container">
      {/* The Header component has been removed from here */}
      <div className="main-content">
        <img src={welcomeImage} alt="Welcome Bus" className="welcome-image" />
        <h1>Welcome to Location Tracker</h1>
        <button className="btn btn-primary" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;