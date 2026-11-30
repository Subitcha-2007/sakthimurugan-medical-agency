import axios from 'axios';
import { handleMockRequest } from './mockBackend';

const isStandaloneStaticHost = () => {
  if (import.meta.env.VITE_API_URL) return false;
  if (typeof window === 'undefined') return false;
  const hostname = window.location.hostname;
  return hostname !== 'localhost' && hostname !== '127.0.0.1';
};

// Smart API Base URL resolver (Auto-detects localhost vs production backend)
const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  return '/api';
};

const api = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 4000,
});

// Helper to turn mock response into a standard Axios response or error
const resolveMockAdapter = async (config) => {
  const mockRes = await handleMockRequest(config);
  const response = {
    data: mockRes.data,
    status: mockRes.status,
    statusText: mockRes.status < 400 ? 'OK' : 'Error',
    headers: {},
    config,
  };

  if (mockRes.status >= 400) {
    const error = new Error(mockRes.data?.message || `Request failed with status code ${mockRes.status}`);
    error.response = response;
    error.config = config;
    error.isAxiosError = true;
    throw error;
  }

  return response;
};

// Request interceptor to attach JWT token and route standalone static deployments directly without 404 network errors
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (isStandaloneStaticHost()) {
      config.adapter = () => resolveMockAdapter(config);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor with resilient fallback if local/remote backend is unavailable
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const isNetworkOrNotFound =
      !error.response ||
      error.response.status === 404 ||
      error.response.status === 502 ||
      error.code === 'ECONNABORTED';

    if (isNetworkOrNotFound && error.config && !error.config._isMockRetry && !error.isAxiosError) {
      try {
        error.config._isMockRetry = true;
        return await resolveMockAdapter(error.config);
      } catch (mockErr) {
        return Promise.reject(mockErr);
      }
    }

    if (error.response && error.response.status === 401) {
      const url = error.config?.url || '';
      const isAuthRequest = url.includes('/auth/login') || url.includes('/auth/register');
      if (!isAuthRequest) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        if (typeof window !== 'undefined' && !window.location.hash.includes('/login')) {
          window.location.hash = '#/login?sessionExpired=true';
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
