import React, { useState, useEffect } from 'react';
import CountryCard from '../components/CountryCard';
import SearchFilter from '../components/SearchFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchAllCountries, fetchCountriesByRegion } from '../services/api';
import '../styles/global.css';
const HomePage = () => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [error, setError] = useState(null);
  
  useEffect(() => {
    loadCountries();
  }, [selectedRegion]);
  
  const loadCountries = async () => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (selectedRegion === 'All') {
        data = await fetchAllCountries();
      } else {
        data = await fetchCountriesByRegion(selectedRegion);
      }
      setCountries(data);
    } catch (err) {
      setError('Failed to load countries. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    const filtered = countries.filter(country => {
      const matchesSearch = country.name?.common?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           country.capital?.[0]?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
    setFilteredCountries(filtered);
  }, [searchTerm, countries]);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-page"><p>{error}</p><button className="btn btn-primary" onClick={loadCountries}>Retry</button></div>;
  
  return (
    <div className="container">
      <div style={{ padding: '32px 0 16px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #1e293b, #2563eb)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🌍 Country Explorer
        </h1>
        <p style={{ color: '#475569', marginTop: '8px' }}>Discover detailed information about countries around the world</p>
      </div>
      
      <SearchFilter 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />
      
      {filteredCountries.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <p>No countries found matching your criteria.</p>
          <button className="btn btn-outline" onClick={() => { setSearchTerm(''); setSelectedRegion('All'); }}>Reset Filters</button>
        </div>
      ) : (
        <>
          <p style={{ margin: '16px 0', color: '#5b6e8c' }}>Showing {filteredCountries.length} countries</p>
          <div className="countries-grid">
            {filteredCountries.map(country => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;