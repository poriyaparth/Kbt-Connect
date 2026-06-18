/**
 * companyRoutes.js — Company Routes
 *
 * Defines the API endpoints for company management:
 * - GET    /api/companies     — List companies (search, filter, paginate)
 * - GET    /api/companies/:id — Get single company
 * - POST   /api/companies     — Create company (admin only)
 * - PUT    /api/companies/:id — Update company (admin only)
 * - DELETE /api/companies/:id — Delete company (admin only)
 */

const express = require('express');
const router = express.Router();
const {
  getCompanies,
  getCompany,
  createCompany,
  updateCompany,
  deleteCompany,
} = require('../controllers/companyController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const uploadImage = require('../middleware/imageUploadMiddleware');

// Protected routes — any logged-in user can view companies
router.get('/', protect, getCompanies);
router.get('/:id', protect, getCompany);

// Admin-only routes — only admins can create, update, or delete
router.post('/', protect, authorize('admin'), uploadImage.single('logo'), createCompany);
router.put('/:id', protect, authorize('admin'), uploadImage.single('logo'), updateCompany);
router.delete('/:id', protect, authorize('admin'), deleteCompany);

module.exports = router;
