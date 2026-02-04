import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTimeByTimezone } from '../data/timeService';
import type { TimeData } from '../data/types';
import { cities } from '../data/cities';
import '../designs/CityDetails.css';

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

// Helper function to get live date for a timezone
const getLiveDate = (timezone: string): string => {
  try {
    return new Date().toLocaleDateString('en-US', {
      timeZone: timezone,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch {
    return 'Unknown Date';
  }
};

// Helper function to get day name from date
const getLiveDayName = (timezone: string): string => {
  try {
    return new Date().toLocaleDateString('en-US', {
      timeZone: timezone,
      weekday: 'long'
    });
  } catch {
    return 'Unknown';
  }
};

// Helper function to get UTC offset
const getUtcOffset = (timezone: string): string => {
  try {
    const date = new Date();
    const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
    const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
    const offset = (tzDate.getTime() - utcDate.getTime()) / (1000 * 60 * 60);
    const sign = offset >= 0 ? '+' : '-';
    const hours = Math.floor(Math.abs(offset));
    const minutes = Math.round((Math.abs(offset) - hours) * 60);
    return `${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  } catch {
    return 'Unknown';
  }
};

// Helper function to get week number
const getWeekNumber = (timezone: string): number => {
  try {
    const date = new Date(new Date().toLocaleString('en-US', { timeZone: timezone }));
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  } catch {
    return 0;
  }
};

function CityDetails() {
  const { timezone } = useParams<{ timezone: string }>();
  const navigate = useNavigate();
  const [timeData, setTimeData] = useState<TimeData | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  // Find city name from our cities list
  const decodedTimezone = timezone ? decodeURIComponent(timezone) : '';
  const cityInfo = cities.find(city => city.timezone === decodedTimezone);

  // Fetch timezone data from API (optional - used for extra info)
  useEffect(() => {
    const fetchTime = async () => {
      if (!decodedTimezone) return;

      try {
        const data = await fetchTimeByTimezone(decodedTimezone);
        setTimeData(data);
      } catch (err) {
        // API failed, but we can still show time using JavaScript
        console.log('API unavailable, using local timezone calculation');
      }
    };

    fetchTime();
  }, [decodedTimezone]);

  // Update time every second for live clock
  useEffect(() => {
    if (!decodedTimezone) return;

    const updateTime = () => {
      setCurrentTime(getLiveTime(decodedTimezone));
      setCurrentDate(getLiveDate(decodedTimezone));
    };

    updateTime(); // Initial update
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [decodedTimezone]);

  // Handle back button click
  const handleBack = () => {
    navigate('/');
  };

  // If no valid timezone, show error
  if (!decodedTimezone) {
    return (
      <div className="city-details">
        <button className="back-button" onClick={handleBack}>
          ← Back to Home
        </button>
        <div className="error-container">
          <p className="error-message">⚠️ Invalid timezone</p>
        </div>
      </div>
    );
  }

  return (
    <div className="city-details">
      <button className="back-button" onClick={handleBack}>
        ← Back to Home
      </button>

      <div className="details-card">
        <div className="city-header">
          <h1>{cityInfo?.name || decodedTimezone}</h1>
          {cityInfo && <span className="country">{cityInfo.country}</span>}
        </div>

        <div className="time-display">
          <div className="current-time">{currentTime || getLiveTime(decodedTimezone)}</div>
          <div className="current-date">{currentDate || getLiveDate(decodedTimezone)}</div>
        </div>

        <div className="timezone-info">
          <div className="info-row">
            <span className="label">Timezone (IANA):</span>
            <span className="value">{decodedTimezone}</span>
          </div>
          <div className="info-row">
            <span className="label">UTC Offset:</span>
            <span className="value">{timeData?.utc_offset || getUtcOffset(decodedTimezone)}</span>
          </div>
          <div className="info-row">
            <span className="label">Day of Week:</span>
            <span className="value">{timeData ? getDayName(timeData.day_of_week) : getLiveDayName(decodedTimezone)}</span>
          </div>
          <div className="info-row">
            <span className="label">Week Number:</span>
            <span className="value">{timeData?.week_number || getWeekNumber(decodedTimezone)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to get day name from number
function getDayName(dayNumber: number): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dayNumber] || 'Unknown';
}

export default CityDetails;