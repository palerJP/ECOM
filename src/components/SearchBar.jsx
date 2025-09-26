import React from 'react';

function SearchBar({ search, setSearch, filter, setFilter }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for clothes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="shirt">Shirts</option>
        <option value="jeans">Jeans</option>
        <option value="dress">Dresses</option>
        <option value="shoes">Shoes</option>
      </select>
    </div>
  );
}

export default SearchBar;