import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md flex items-center bg-white/30 backdrop-blur-md rounded-full p-2 shadow-lg border border-white/20">
      <input
        type="text"
        placeholder="Search city..."
        className="flex-1 bg-transparent border-none outline-none px-4 text-white placeholder-white/70 text-lg"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button 
        type="submit" 
        className="p-2 bg-white/20 hover:bg-white/40 rounded-full transition duration-300 text-white"
      >
        <Search size={24} />
      </button>
    </form>
  );
};

export default SearchBar;