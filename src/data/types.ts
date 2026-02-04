// Type for city data
export interface City {
  name: string;
  timezone: string;
  country: string;
}

// Type for API response from WorldTimeAPI
export interface TimeData {
  timezone: string;
  datetime: string;
  utc_offset: string;
  day_of_week: number;
  day_of_year: number;
  week_number: number;
}
