import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ title, showBackButton = false }) => {
  const navigate = useNavigate();

  return (
    <div className="header">
      {showBackButton && (
        <button className="back-button" onClick={() => navigate(-1)}>
          &lt; Go Back
        </button>
      )}
      <span className="header-title">{title}</span>
    </div>
  );
};

export default Header;