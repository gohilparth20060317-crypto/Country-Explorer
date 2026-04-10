import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/global.css';
const CountryCard = ({ country }) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/country/${country.cca3}`);
  };
  
  const formatPopulation = (pop) => {
    if (!pop) return 'N/A';
    return new Intl.NumberFormat().format(pop);
  };
  
  return (
    <div className="country-card" onClick={handleClick}>
      <img 
        src={country.flags?.svg || country.flags?.png} 
        alt={`Flag of ${country.name?.common}`}
        className="country-flag"
        loading="lazy"
      />
      <div className="country-info">
        <h3 className="country-name">{country.name?.common || 'Unknown'}</h3>
        <div className="country-detail">
          <span>📍</span> {country.capital?.[0] || 'No capital'}
        </div>
        <div className="country-detail">
          <span>👥</span> {formatPopulation(country.population)}
        </div>
        <div className="country-detail">
          <span>🌍</span> {country.region || 'Unknown'}
        </div>
      </div>
    </div>
  );
};

export default CountryCard;