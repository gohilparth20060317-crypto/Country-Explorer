import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchCountryByCode, fetchCountriesByCodes } from '../services/api';
import '../styles/global.css';
const CountryDetailPage = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [borderCountries, setBorderCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    loadCountryDetails();
  }, [code]);
  
  const loadCountryDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCountryByCode(code);
      setCountry(data);
      
      if (data.borders && data.borders.length > 0) {
        const borders = await fetchCountriesByCodes(data.borders);
        setBorderCountries(borders);
      } else {
        setBorderCountries([]);
      }
    } catch (err) {
      setError('Unable to load country details.');
    } finally {
      setLoading(false);
    }
  };
  
  const formatPopulation = (pop) => {
    return new Intl.NumberFormat().format(pop);
  };
  
  const formatCurrency = (currencies) => {
    if (!currencies) return 'N/A';
    const curr = Object.values(currencies)[0];
    return `${curr.name} (${curr.symbol || 'N/A'})`;
  };
  
  const formatLanguages = (languages) => {
    if (!languages) return 'N/A';
    return Object.values(languages).join(', ');
  };
  
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-page"><p>{error}</p><button className="btn btn-primary" onClick={loadCountryDetails}>Retry</button></div>;
  if (!country) return <div className="error-page"><p>Country not found</p><Link to="/" className="btn btn-primary">Go Home</Link></div>;
  
  return (
    <div className="container">
      <div className="back-button">
        <button onClick={() => navigate(-1)} className="btn btn-outline">
          ← Back to Explorer
        </button>
      </div>
      
      <div className="detail-container">
        <div className="detail-header">
          <div>
            <h1 className="detail-title">{country.name?.common}</h1>
            <p className="detail-sub">{country.name?.official}</p>
          </div>
          <img 
            src={country.flags?.svg || country.flags?.png}
            alt={`Flag of ${country.name?.common}`}
            className="detail-flag-large"
          />
        </div>
        
        <div className="detail-body">
          <div className="info-grid">
            <div className="info-card">
              <div className="info-label">CAPITAL</div>
              <div className="info-value">{country.capital?.[0] || 'N/A'}</div>
            </div>
            <div className="info-card">
              <div className="info-label">POPULATION</div>
              <div className="info-value">{formatPopulation(country.population)}</div>
            </div>
            <div className="info-card">
              <div className="info-label">REGION</div>
              <div className="info-value">{country.region} {country.subregion && `(${country.subregion})`}</div>
            </div>
            <div className="info-card">
              <div className="info-label">CURRENCY</div>
              <div className="info-value">{formatCurrency(country.currencies)}</div>
            </div>
            <div className="info-card">
              <div className="info-label">LANGUAGES</div>
              <div className="info-value">{formatLanguages(country.languages)}</div>
            </div>
            <div className="info-card">
              <div className="info-label">AREA</div>
              <div className="info-value">{country.area?.toLocaleString()} km²</div>
            </div>
            <div className="info-card">
              <div className="info-label">TIMEZONES</div>
              <div className="info-value">{country.timezones?.[0]}{country.timezones?.length > 1 ? ` +${country.timezones.length - 1} more` : ''}</div>
            </div>
            <div className="info-card">
              <div className="info-label">MAPS</div>
              <div className="info-value">
                <a href={country.maps?.googleMaps} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>View on Google Maps ↗</a>
              </div>
            </div>
          </div>
          
          {borderCountries.length > 0 && (
            <div className="border-countries">
              <div className="info-label">BORDERING COUNTRIES</div>
              <div className="badge-container">
                {borderCountries.map(border => (
                  <Link key={border.cca3} to={`/country/${border.cca3}`}>
                    <div className="badge">
                      {border.flags?.png ? (
                        <img src={border.flags.png} alt="" style={{ width: '20px', height: '14px', marginRight: '8px', verticalAlign: 'middle' }} />
                      ) : null}
                      {border.name?.common}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryDetailPage;