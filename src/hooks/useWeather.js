import { useState } from 'react';
import { fetchWeatherData } from '../api/weatherApi';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeather = async (city) => {
    if (!city) return;
    
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const data = await fetchWeatherData(city);
      setWeather(data);
    } catch (err) {
      
      if (err.response && err.response.status === 404) {
        setError('Invalid City Name');
      } else {
        setError('Something went wrong.');
      }
    } finally {
      setLoading(false);
    }
  };

  return { weather, loading, error, getWeather };
};