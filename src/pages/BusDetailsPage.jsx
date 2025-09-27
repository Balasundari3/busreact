// src/pages/BusDetailsPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import axios from 'axios';
import busImage from '../assets/bus.png'; // Make sure to add an image to src/assets

const BusDetailsPage = () => {
  const { id } = useParams();
  const [bus, setBus] = useState(null);
  const [stops, setStops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const busResponse = await axios.get(`http://localhost:8081/api/buses/${id}`);
        setBus(busResponse.data);

        const stopsResponse = await axios.get(`http://localhost:8081/api/route-stops/bus/${id}`);
        setStops(stopsResponse.data);

        setLoading(false);
      } catch (err) {
        setError('Failed to fetch bus details.');
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleTrackBus = () => {
    alert('Tracking functionality is not implemented yet.');
  };

  // Helper function to calculate the time difference in minutes
  const calculateTimeDifference = (time1, time2) => {
    if (!time1 || !time2) {
      return null;
    }
    const [h1, m1, s1] = time1.split(':').map(Number);
    const [h2, m2, s2] = time2.split(':').map(Number);

    const date1 = new Date(0, 0, 0, h1, m1, s1);
    const date2 = new Date(0, 0, 0, h2, m2, s2);

    const diffMs = date2.getTime() - date1.getTime();
    if (diffMs < 0) { // Handle cases where a stop is on the next day (e.g., 23:00 to 01:00)
        date2.setDate(date2.getDate() + 1);
        const newDiffMs = date2.getTime() - date1.getTime();
        return Math.floor(newDiffMs / 60000);
    }

    return Math.floor(diffMs / 60000);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!bus) return <p>Bus not found.</p>;

  return (
    <div className="screen-container">
      <Header showBackButton={true} />
      <div className="main-content" style={{ alignItems: 'flex-start' }}>
        <div className="bus-details-container">
          <div className="bus-details-header">
            <img src={busImage} alt="Bus" />
            <div className="bus-details-info">
              <h2>Bus no - {bus.busNumber}</h2>
              <p>Bus Name: {bus.busName}</p>
              <p>Route: {bus.startLocation} to {bus.endLocation}</p>
              <p>Times: {bus.startTime} to {bus.endTime}</p>
              <p>Major City: {bus.majorCity}</p>
            </div>
          </div>

          <div className="routes-container">
            <h3>Routes</h3>
            <ul className="route-list">
              {stops.length > 0 ? (
                stops.map((stop, index) => {
                  const nextStop = stops[index + 1];
                  const timeDiff = nextStop ? calculateTimeDifference(stop.stopTime, nextStop.stopTime) : null;

                  return (
                    <li key={stop.id} className="route-stop-item">
                      <h4>{stop.stopName}</h4>
                      <p>{stop.stopTime}</p>
                      {timeDiff !== null && (
                        <span className="time-difference-bubble">
                          in {timeDiff} mins
                        </span>
                      )}
                    </li>
                  );
                })
              ) : (
                <p>No stops found for this route.</p>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusDetailsPage;