import React from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ErrorMessage from './components/ErrorMessage';
import { useWeather } from './hooks/useWeather';
import { getBackgroundGradient } from './utils/helpers';

function App() {
  const { weather, loading, error, getWeather } = useWeather();

  
  const bgClass = getBackgroundGradient(weather?.main?.temp);

  return (
     
    <div className={`min-h-screen w-full bg-gradient-to-br ${bgClass} transition-colors duration-1000 flex flex-col items-center justify-start p-4 pt-20 `}>
      
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-md">
          Weather Mini App
        </h1>

        
        <SearchBar onSearch={getWeather} />

        
        {loading && (
          <div className="mt-10 text-white text-xl animate-pulse text-center">
            Fetching weather data...
          </div>
        )}

        
        {error && <ErrorMessage message={error} />}

        
        {!loading && !error && weather && (
          <WeatherCard data={weather} />
        )}
      </div>
      <footer className="absolute bottom-4 text-white/60 text-sm">
  Designed by &copy; Abhishek Mishra
</footer>
    </div>
  );
}

export default App;