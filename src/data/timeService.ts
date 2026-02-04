import type { TimeData } from './types';

const BASE_URL = 'https://worldtimeapi.org/api/timezone';

// Fetch time data for a specific timezone
export const fetchTimeByTimezone = async (timezone: string): Promise<TimeData> => {
  try {
    const response = await fetch(`${BASE_URL}/${timezone}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch time data: ${response.status}`);
    }
    
    const data: TimeData = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

// Format time from ISO string
export const formatTime = (datetime: string): string => {
  const date = new Date(datetime);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
};

// Format date from ISO string
export const formatDate = (datetime: string): string => {
  const date = new Date(datetime);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
