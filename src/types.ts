export interface LocationData {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  aqi: number;
  pm25: number;
  pm10: number;
  status: 'Good' | 'Moderate' | 'Unhealthy' | 'Very Unhealthy';
  temperature: number;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  pressure: number;
  weatherCode: number;
  updatedAt: string;
}

export interface ClimateTrendPoint {
  time: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  pressure: number;
}

export interface AirTrendPoint {
  time: string;
  aqi: number;
  pm25: number;
  pm10: number;
}

export interface CommunityEvent {
  id: string;
  title: string;
  organizer: string;
  date: string;
  location: string;
  type: 'Tree Planting' | 'River Cleanup' | 'Recycling' | 'Education' | 'Campaign';
  description: string;
  participants: number;
  status: 'Upcoming' | 'Completed' | 'Ongoing';
}

export interface EnvironmentalActionReport {
  id: string;
  fullName: string;
  email: string;
  communityName: string;
  activityType: 'Tree Planting' | 'River Cleanup' | 'Recycling' | 'Environmental Education' | 'Environmental Campaign' | 'Other';
  location: string;
  description: string;
  activityDate: string;
  approved: boolean;
}
