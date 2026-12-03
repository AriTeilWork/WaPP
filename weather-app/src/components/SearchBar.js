import React, { useState } from 'react';

const SearchBar = ({ onSearch, onLocate, locationStatus }) => {
  const [city, setCity] = useState('');
  const locating = locationStatus === 'pending';

  const handleSearch = (event) => {
    event.preventDefault();
    const query = city.trim();
    if (query) {
      onSearch(query);
    }
  };

  return (
    <form className="search" onSubmit={handleSearch}>
      <input
        type="text"
        aria-label="City name"
        placeholder="Enter city name"
        spellCheck="false"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit">Search</button>
      <button type="button" onClick={onLocate} disabled={locating}>
        {locating ? 'Finding location…' : 'Use my location'}
      </button>
      {locationStatus === 'error' && (
        <p className="location-status" role="status">Could not get your location. Search for a city or pick a spot on the map.</p>
      )}
    </form>
  );
};

export default SearchBar;
