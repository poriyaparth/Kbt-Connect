/**
 * adminController.js — Admin Dashboard & Student Management Controller
 *
 * Handles admin-specific operations:
 * - getDashboardStats: Get summary statistics for the admin dashboard
 * - getStudents:       List/search/filter all students
 * - getStudentById:    View a specific student's full profile
 */

const User = require('../models/User');
const Company = require('../models/Company');
const Application = require('../models/Application');

/**
 * getDashboardStats — Get statistics for the admin dashboard
 *
 * @route   GET /api/admin/dashboard
 * @access  Admin only
 *
 * Returns counts of: total students, total companies, total applications, selected students
 */
const getDashboardStats = async (req, res) => {
  try {
    // Count all students
    const totalStudents = await User.countDocuments({ role: 'student' });

    // Count all companies
    const totalCompanies = await Company.countDocuments();

    // Count all applications
    const totalApplications = await Application.countDocuments();

    // Count applications with "Selected" status
    const selectedStudents = await Application.countDocuments({ status: 'Selected' });

    res.json({
      totalStudents,
      totalCompanies,
      totalApplications,
      selectedStudents,
    });
  } catch (error) {
    console.error('Dashboard stats error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * getStudents — List all students with search and filter options
 *
 * @route   GET /api/admin/students
 * @access  Admin only
 *
 * Query params:
 *   - search: search in name or PRN
 *   - department: filter by department
 *   - year: filter by year
 *   - minCgpa: minimum CGPA filter
 *   - page, limit: pagination
 */
const getStudents = async (req, res) => {
  try {
    const { search, department, year, minCgpa, page = 1, limit = 10 } = req.query;

    // Only find users with role 'student'
    const filter = { role: 'student' };

    // Search by name or PRN
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { prn: { $regex: search, $options: 'i' } },
      ];
    }

    // Filter by department
    if (department) {
      filter.department = { $regex: department, $options: 'i' };
    }

    // Filter by year
    if (year) {
      filter.year = parseInt(year);
    }

    // Filter by minimum CGPA
    if (minCgpa) {
      filter.cgpa = { $gte: parseFloat(minCgpa) };
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const total = await User.countDocuments(filter);

    const students = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    res.json({
      data: students,
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalStudents: total,
    });
  } catch (error) {
    console.error('Get students error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * getStudentById — View a specific student's full profile
 *
 * @route   GET /api/admin/students/:id
 * @access  Admin only
 *
 * Returns the student's profile along with their applications.
 */
const getStudentById = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');

    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Also get the student's applications
    const applications = await Application.find({ studentId: req.params.id })
      .populate('companyId', 'companyName role package location status')
      .sort({ appliedDate: -1 });

    res.json({
      student,
      applications,
    });
  } catch (error) {
    console.error('Get student by ID error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getDashboardStats,
  getStudents,
  getStudentById,
};
