/**
 * companyController.js — Company CRUD Controller
 *
 * Handles all company-related operations:
 * - getCompanies:  List companies with search, filter, and pagination
 * - getCompany:    Get a single company by ID
 * - createCompany: Add a new company (admin only)
 * - updateCompany: Edit a company (admin only)
 * - deleteCompany: Remove a company (admin only)
 */

const Company = require('../models/Company');
const cloudinary = require('../utils/cloudinary');
const streamifier = require('streamifier');

/**
 * getCompanies — List all companies with optional search, filter, and pagination
 *
 * @route   GET /api/companies
 * @access  Protected
 *
 * Query params:
 *   - search: text to search in company name (case-insensitive)
 *   - location: filter by location
 *   - minPackage: minimum package in LPA
 *   - maxPackage: maximum package in LPA
 *   - page: page number (default: 1)
 *   - limit: items per page (default: 10)
 */
const getCompanies = async (req, res) => {
  try {
    const {
      search,
      location,
      minPackage,
      maxPackage,
      page = 1,
      limit = 10,
    } = req.query;

    // Build the filter object
    const filter = {};

    // Search by company name using case-insensitive regex
    if (search) {
      filter.companyName = { $regex: search, $options: 'i' };
    }

    // Filter by location (case-insensitive)
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    // Filter by package range
    if (minPackage || maxPackage) {
      filter.package = {};
      if (minPackage) filter.package.$gte = Number(minPackage);
      if (maxPackage) filter.package.$lte = Number(maxPackage);
    }

    // Calculate pagination values
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Count total matching documents (for total pages calculation)
    const total = await Company.countDocuments(filter);

    // Fetch companies with pagination, sorted by newest first
    const companies = await Company.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    res.json({
      data: companies,
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalCompanies: total,
    });
  } catch (error) {
    console.error('Get companies error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * getCompany — Get a single company by its ID
 *
 * @route   GET /api/companies/:id
 * @access  Protected
 */
const getCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.json(company);
  } catch (error) {
    console.error('Get company error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * createCompany — Add a new company/job posting
 *
 * @route   POST /api/companies
 * @access  Admin only
 */
const createCompany = async (req, res) => {
  try {
    const { companyName, role, package: pkg, eligibilityCgpa, description, location, lastDate } = req.body;

    // Validate required fields
    if (!companyName || !role || !pkg || !eligibilityCgpa || !description || !location || !lastDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    let logoUrl = '';

    // Handle logo upload if a file was provided
    if (req.file) {
      try {
        const uploadResult = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: 'kbt_connect_logos' },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });
        logoUrl = uploadResult.secure_url;
      } catch (uploadError) {
        console.error('Logo upload error:', uploadError);
        return res.status(500).json({ message: 'Failed to upload logo' });
      }
    }

    const company = await Company.create({
      companyName,
      role,
      package: pkg,
      eligibilityCgpa,
      description,
      location,
      lastDate,
      logo: logoUrl,
    });

    res.status(201).json(company);
  } catch (error) {
    console.error('Create company error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * updateCompany — Edit an existing company
 *
 * @route   PUT /api/companies/:id
 * @access  Admin only
 */
const updateCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Update fields that were provided in the request body
    const { companyName, role, package: pkg, eligibilityCgpa, description, location, lastDate } = req.body;

    if (companyName) company.companyName = companyName;
    if (role) company.role = role;
    if (pkg) company.package = pkg;
    if (eligibilityCgpa) company.eligibilityCgpa = eligibilityCgpa;
    if (description) company.description = description;
    if (location) company.location = location;
    if (lastDate) company.lastDate = lastDate;

    // Handle logo upload if a new file was provided
    if (req.file) {
      try {
        const uploadResult = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: 'kbt_connect_logos' },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });
        company.logo = uploadResult.secure_url;
      } catch (uploadError) {
        console.error('Logo upload error:', uploadError);
        return res.status(500).json({ message: 'Failed to upload new logo' });
      }
    }

    const updatedCompany = await company.save();
    res.json(updatedCompany);
  } catch (error) {
    console.error('Update company error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * deleteCompany — Remove a company
 *
 * @route   DELETE /api/companies/:id
 * @access  Admin only
 */
const deleteCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: 'Company removed successfully' });
  } catch (error) {
    console.error('Delete company error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getCompanies,
  getCompany,
  createCompany,
  updateCompany,
  deleteCompany,
};
