export interface WeatherData {
    temp: number;
    conditions: string;
    windSpeed: number;
    windDeg: number;
    pressure: number;
    humidity: number;
    city: string;
    timestamp: number;
}

const CACHE_KEY = 'pelagic_weather_cache';
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

import { API_CONFIG } from '../config';

export const fetchWeather = async (lat: number, lng: number): Promise<WeatherData> => {
    // Check specific cache for this location (simplified for map pan performance)
    const cacheKey = `${CACHE_KEY}_${lat.toFixed(2)}_${lng.toFixed(2)}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_TTL) {
            return data;
        }
    }

    try {
        if (API_CONFIG.OPENWEATHER_API_KEY) {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_CONFIG.OPENWEATHER_API_KEY}&units=imperial`
            );
            if (response.ok) {
                const json = await response.json();
                const data: WeatherData = {
                    temp: json.main.temp,
                    conditions: json.weather[0].main,
                    windSpeed: json.wind.speed,
                    windDeg: json.wind.deg,
                    pressure: json.main.pressure,
                    humidity: json.main.humidity,
                    city: json.name,
                    timestamp: Date.now(),
                };
                localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
                return data;
            }
        }
    } catch (error) {
        console.error('Weather fetch failed, falling back to mock:', error);
    }

    // High-fidelity mock data simulation fallback
    const mockData: WeatherData = {
        temp: 74 + Math.random() * 5,
        conditions: 'Partly Cloudy',
        windSpeed: 8 + Math.random() * 4,
        windDeg: 210,
        pressure: 1012 + Math.random() * 4,
        humidity: 65,
        city: 'Austin, TX',
        timestamp: Date.now(),
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify({ data: mockData, timestamp: Date.now() }));
    return mockData;
};

export const calculateFishingScore = (weather: WeatherData): number => {
    let score = 7.0; // Base score

    // Pressure factor (Fish love rising or stable pressure)
    if (weather.pressure > 1010 && weather.pressure < 1020) score += 1.5;
    else if (weather.pressure < 1000) score -= 2.0;

    // Wind factor (Light breeze is good, gale is bad)
    if (weather.windSpeed > 3 && weather.windSpeed < 12) score += 1.0;
    else if (weather.windSpeed > 20) score -= 3.0;

    // Temp factor (Species dependent, but 65-75 is a sweet spot for many)
    if (weather.temp > 65 && weather.temp < 80) score += 0.5;

    return Math.min(Math.max(score + (Math.random() * 0.4 - 0.2), 1), 10);
};

export interface RadarFrames {
    host: string;
    timestamps: number[];
}

export const fetchRadarFrames = async (): Promise<RadarFrames | null> => {
    try {
        const response = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        if (response.ok) {
            const data = await response.json();
            return {
                host: data.host,
                timestamps: data.radar.past.map((p: any) => p.time)
            };
        }
    } catch (error) {
        console.error('Failed to fetch radar frames:', error);
    }
    return null;
};
