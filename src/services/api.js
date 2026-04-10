// src/services/api.js
import axios from 'axios';

const BASE_URL = 'https://restcountries.com/v3.1';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const fetchAllCountries = async () => {
  try {
    const response = await api.get('/all?fields=name,flags,population,region,capital,cca3');
    return response.data;
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
};

export const fetchCountryByCode = async (code) => {
  try {
    const response = await api.get(`/alpha/${code}`);
    return response.data[0];
  } catch (error) {
    console.error('Error fetching country details:', error);
    throw error;
  }
};

export const fetchCountriesByCodes = async (codes) => {
  if (!codes || codes.length === 0) return [];
  try {
    const response = await api.get(`/alpha?codes=${codes.join(',')}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching border countries:', error);
    return [];
  }
};

export const fetchCountriesByRegion = async (region) => {
  try {
    const response = await api.get(`/region/${region}?fields=name,flags,population,region,capital,cca3`);
    return response.data;
  } catch (error) {
    console.error('Error fetching by region:', error);
    throw error;
  }
};