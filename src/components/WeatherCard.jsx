import React from 'react';
import { motion } from 'framer-motion'; 

const WeatherCard = ({ data }) => {
  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-8 text-center text-white"
    >
      <h2 className="text-4xl font-bold mb-2">{data.name}, {data.sys.country}</h2>
      
      <div className="flex flex-col items-center justify-center my-6">
        <img 
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`} 
          alt={data.weather[0].description}
          className="w-32 h-32 drop-shadow-lg"
        />
        <h1 className="text-7xl font-thin">
          {Math.round(data.main.temp)}°
        </h1>
        <p className="text-xl capitalize mt-2 font-medium bg-white/20 px-4 py-1 rounded-full">
          {data.weather[0].description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-xs mx-auto mt-6 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
        <div className="flex flex-col">
          <span className="text-sm opacity-70">Humidity</span>
          <span className="text-xl font-semibold">{data.main.humidity}%</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm opacity-70">Wind Speed</span>
          <span className="text-xl font-semibold">{data.wind.speed} m/s</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;