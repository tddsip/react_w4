import React from 'react';
import './SearchBar.css';

const SearchBar = ({ query, setQuery }) => {
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search users by name, email, phone, or city..."
        value={query}
        onChange={handleChange}
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;
