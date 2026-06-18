/**
 * adminRoutes.js — Admin Dashboard & Student Management Routes
 *
 * Defines the API endpoints for admin operations:
 * - GET /api/admin/dashboard     — Get dashboard statistics
 * - GET /api/admin/students      — List/search/filter students
 * - GET /api/admin/students/:id  — View a specific student's profile
 *
 * All routes are protected and restricted to admin role only.
 */

const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getStudents,
  getStudentById,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// All admin routes require authentication and admin role
router.get('/dashboard', protect, authorize('admin'), getDashboardStats);
router.get('/students', protect, authorize('admin'), getStudents);
router.get('/students/:id', protect, authorize('admin'), getStudentById);

module.exports = router;
