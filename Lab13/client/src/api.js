import axios from 'axios';

const runtimeApiUrl =
  typeof window !== 'undefined' && window.__API_URL__ ? window.__API_URL__ : null;

const api = axios.create({
  baseURL: runtimeApiUrl || import.meta.env.VITE_API_URL || '/api',
});

export default api;
