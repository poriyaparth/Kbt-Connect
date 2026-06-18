/**
 * applicationService.js — Application API Service
 *
 * Contains functions that call the backend application endpoints.
 */

import api from './api';

/**
 * applyToCompany — Submit an application (student only)
 * @param {string} companyId - The company to apply to
 * @returns {Object} - Created application
 */
const applyToCompany = async (companyId) => {
  const response = await api.post('/applications', { companyId });
  return response.data;
};

/**
 * getMyApplications — Get current student's applications
 * @returns {Array} - List of applications with company details
 */
const getMyApplications = async () => {
  const response = await api.get('/applications/my');
  return response.data;
};

/**
 * getAllApplications — Get all applications (admin only)
 * @param {Object} params - { status, companyId, page, limit }
 * @returns {Object} - { data, currentPage, totalPages, totalApplications }
 */
const getAllApplications = async (params = {}) => {
  const response = await api.get('/applications', { params });
  return response.data;
};

/**
 * updateStatus — Update application status (admin only)
 * @param {string} id - Application ID
 * @param {string} status - New status
 * @returns {Object} - Updated application
 */
const updateStatus = async (id, status) => {
  const response = await api.put(`/applications/${id}/status`, { status });
  return response.data;
};

const applicationService = { applyToCompany, getMyApplications, getAllApplications, updateStatus };
export default applicationService;
