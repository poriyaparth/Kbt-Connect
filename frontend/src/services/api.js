/**
 * api.js — Axios Instance with Token Interceptor
 *
 * Creates a configured axios instance that:
 * 1. Uses the backend API URL from environment variables
 * 2. Automatically attaches the JWT token to every request
 * 3. Handles common error responses (401 = redirect to login)
 */

import axios from 'axios';

// Create an axios instance with the base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor — runs before every request
 * Attaches the JWT token from localStorage to the Authorization header
 */
api.interceptors.request.use(
  (config) => {
    // Get user data from localStorage
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const { token } = JSON.parse(userInfo);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor — runs after every response
 * If we get a 401 (unauthorized), clear localStorage and redirect to login
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear stored user data
      localStorage.removeItem('userInfo');
      // Redirect to login page (only if not already there)
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
