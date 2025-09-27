import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import axios from 'axios';
import busImage from '../assets/bus.png'; // Make sure to add an image to src/assets

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const startLocation = searchParams.get('start');
  const endLocation = searchParams.get('end');
  const majorCity = searchParams.get('city');

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const response = await axios.get('http://localhost:8081/api/buses/search', {
          params: {
            startLocation,
            endLocation,
            majorCity,
          },
        });
        setBuses(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch buses. Please try again.');
        setLoading(false);
      }
    };

    fetchBuses();
  }, [startLocation, endLocation, majorCity]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="screen-container">
      <Header title="Available buses on that route" showBackButton={true} />
      <div className="main-content">
        <div className="bus-list">
          {buses.length > 0 ? (
            buses.map((bus) => (
              <div key={bus.id} className="bus-card" onClick={() => navigate(`/bus-details/${bus.id}`)}>
                <img src={busImage} alt="Bus" className="bus-image" />
                <div className="bus-info">
                  <h4>No: {bus.busNumber}</h4>
                  <p>Name: {bus.busName}</p>
                  <p>Route: {bus.startLocation} to {bus.endLocation}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No buses found for this route.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;