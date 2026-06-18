/**
 * companyService.js — Company API Service
 *
 * Contains functions that call the backend company endpoints.
 */

import api from './api';

/**
 * getCompanies — Fetch companies with optional filters
 * @param {Object} params - { search, location, minPackage, maxPackage, page, limit }
 * @returns {Object} - { data, currentPage, totalPages, totalCompanies }
 */
const getCompanies = async (params = {}) => {
  const response = await api.get('/companies', { params });
  return response.data;
};

/**
 * getCompany — Fetch a single company by ID
 * @param {string} id - Company ID
 * @returns {Object} - Company details
 */
const getCompany = async (id) => {
  const response = await api.get(`/companies/${id}`);
  return response.data;
};

/**
 * createCompany — Create a new company (admin only)
 * @param {Object} companyData - Company fields
 * @returns {Object} - Created company
 */
const createCompany = async (companyData) => {
  const formData = new FormData();
  Object.keys(companyData).forEach((key) => {
    if (companyData[key] !== null && companyData[key] !== undefined) {
      formData.append(key, companyData[key]);
    }
  });

  const response = await api.post('/companies', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

/**
 * updateCompany — Update an existing company (admin only)
 * @param {string} id - Company ID
 * @param {Object} companyData - Updated fields
 * @returns {Object} - Updated company
 */
const updateCompany = async (id, companyData) => {
  const formData = new FormData();
  Object.keys(companyData).forEach((key) => {
    if (companyData[key] !== null && companyData[key] !== undefined) {
      formData.append(key, companyData[key]);
    }
  });

  const response = await api.put(`/companies/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

/**
 * deleteCompany — Delete a company (admin only)
 * @param {string} id - Company ID
 * @returns {Object} - Success message
 */
const deleteCompany = async (id) => {
  const response = await api.delete(`/companies/${id}`);
  return response.data;
};

const companyService = { getCompanies, getCompany, createCompany, updateCompany, deleteCompany };
export default companyService;
