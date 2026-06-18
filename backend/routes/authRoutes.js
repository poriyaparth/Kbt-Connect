/**
 * authRoutes.js — Authentication Routes
 *
 * Defines the API endpoints for user authentication:
 * - POST /api/auth/register — Register a new student
 * - POST /api/auth/login    — Login (student or admin)
 * - GET  /api/auth/me       — Get current user details (protected)
 */

const express = require('express');
const router = express.Router();
const {
  register,
  registerValidation,
  login,
  loginValidation,
  getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes — no authentication needed
router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);

// Protected route — requires JWT token
router.get('/me', protect, getMe);

module.exports = router;
