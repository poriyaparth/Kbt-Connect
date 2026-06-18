/**
 * applicationRoutes.js — Application Routes
 *
 * Defines the API endpoints for job applications:
 * - POST /api/applications         — Apply to a company (student only)
 * - GET  /api/applications/my      — Get own applications (student only)
 * - GET  /api/applications         — Get all applications (admin only)
 * - PUT  /api/applications/:id/status — Update application status (admin only)
 */

const express = require('express');
const router = express.Router();
const {
  applyToCompany,
  getMyApplications,
  getAllApplications,
  updateStatus,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Student routes
router.post('/', protect, authorize('student'), applyToCompany);
router.get('/my', protect, authorize('student'), getMyApplications);

// Admin routes
router.get('/', protect, authorize('admin'), getAllApplications);
router.put('/:id/status', protect, authorize('admin'), updateStatus);

module.exports = router;
