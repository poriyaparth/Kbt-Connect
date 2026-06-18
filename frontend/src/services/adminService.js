/**
 * adminService.js — Admin API Service
 *
 * Contains functions that call the backend admin endpoints.
 */

import api from './api';

/**
 * getDashboardStats — Get admin dashboard statistics
 * @returns {Object} - { totalStudents, totalCompanies, totalApplications, selectedStudents }
 */
const getDashboardStats = async () => {
  const response = await api.get('/admin/dashboard');
  return response.data;
};

/**
 * getStudents — List students with optional filters
 * @param {Object} params - { search, department, year, minCgpa, page, limit }
 * @returns {Object} - { data, currentPage, totalPages, totalStudents }
 */
const getStudents = async (params = {}) => {
  const response = await api.get('/admin/students', { params });
  return response.data;
};

/**
 * getStudentById — Get a specific student's profile
 * @param {string} id - Student ID
 * @returns {Object} - { student, applications }
 */
const getStudentById = async (id) => {
  const response = await api.get(`/admin/students/${id}`);
  return response.data;
};

const adminService = { getDashboardStats, getStudents, getStudentById };
export default adminService;
