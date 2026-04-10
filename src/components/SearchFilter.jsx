import React from 'react';
import '../styles/global.css';
const SearchFilter = ({ searchTerm, setSearchTerm, selectedRegion, setSelectedRegion }) => {
  const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic'];
  
  return (
    <div className="header-actions">
      <div className="search-bar">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search by country name or capital..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
          >
            ✕
          </button>
        )}
      </div>
      
      <select 
        className="filter-select"
        value={selectedRegion}
        onChange={(e) => setSelectedRegion(e.target.value)}
      >
        {regions.map(region => (
          <option key={region} value={region}>
            {region === 'All' ? '🌐 All Regions' : `🌍 ${region}`}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchFilter;