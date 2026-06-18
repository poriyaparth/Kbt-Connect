/**
 * authService.js — Authentication API Service
 *
 * Contains functions that call the backend auth endpoints:
 * - register: Create a new student account
 * - login: Authenticate and get a JWT token
 * - getMe: Get the current user's details
 */

import api from './api';

/**
 * register — Register a new student
 * @param {Object} userData - { name, email, password, prn, department, year, cgpa, phone }
 * @returns {Object} - User data with JWT token
 */
const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

/**
 * login — Authenticate a user
 * @param {Object} credentials - { email, password }
 * @returns {Object} - User data with JWT token
 */
const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

/**
 * getMe — Get current user details
 * @returns {Object} - User profile data
 */
const getMe = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

const authService = { register, login, getMe };
export default authService;
