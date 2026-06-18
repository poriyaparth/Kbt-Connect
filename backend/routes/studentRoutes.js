/**
 * studentRoutes.js — Student Profile Routes
 *
 * Defines the API endpoints for student profile management:
 * - GET  /api/students/profile        — Get own profile
 * - PUT  /api/students/profile        — Update profile info
 * - POST /api/students/profile/resume — Upload resume
 *
 * All routes are protected (require JWT) and restricted to students only.
 */

const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  uploadResume,
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');

// All student routes require authentication and student role
router.get('/profile', protect, authorize('student'), getProfile);
router.put('/profile', protect, authorize('student'), updateProfile);
router.post(
  '/profile/resume',
  protect,
  authorize('student'),
  upload.single('resume'),
  uploadResume
);

module.exports = router;
