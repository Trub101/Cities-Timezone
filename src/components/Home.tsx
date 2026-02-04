import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cities } from '../data/cities';
import type { City } from '../data/types';
import '../designs/Home.css';

// Helper function to get live time for a timezone
const getLiveTime = (timezone: string): string => {
  try {
    return new Date().toLocaleTimeString('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  } catch {
    return '--:--:--';
  }
};

function Home() {
  const [currentTimes, setCurrentTimes] = useState<{ [key: string]: string }>({});
  const navigate = useNavigate();

  // Update times every second for live clock
  useEffect(() => {
    const updateTimes = () => {
      const times: { [key: string]: string } = {};
      cities.forEach((city: City) => {
        times[city.timezone] = getLiveTime(city.timezone);
      });
      setCurrentTimes(times);
    };

    updateTimes(); // Initial update
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle city card click
  const handleCityClick = (timezone: string) => {
    navigate(`/city/${encodeURIComponent(timezone)}`);
  };

  return (
    <div className="home">
      <div className="cities-grid">
        {cities.map((city: City) => (
          <div
            key={city.timezone}
            className="city-card"
            onClick={() => handleCityClick(city.timezone)}
          >
            <div className="city-name">{city.name}</div>
            <div className="city-country">{city.country}</div>
            <div className="city-time">
              {currentTimes[city.timezone] || getLiveTime(city.timezone)}
            </div>
            <div className="city-timezone">{city.timezone}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
