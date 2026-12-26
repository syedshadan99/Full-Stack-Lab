import axios from 'axios';

function resolveApiBaseUrl() {
  const raw =
    (typeof window !== 'undefined' && window.__API_URL__) ||
    import.meta.env.VITE_API_URL ||
    '/api';
  const trimmed = String(raw).trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === '/api') return '/api';
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
}

const api = axios.create({
  baseURL: resolveApiBaseUrl(),
});

export default api;
