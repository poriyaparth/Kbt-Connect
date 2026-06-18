/**
 * studentController.js — Student Profile Controller
 *
 * Handles student-specific actions:
 * - getProfile:    Get the logged-in student's profile
 * - updateProfile: Update profile/academic information
 * - uploadResume:  Upload a resume file (PDF/DOC)
 */

const User = require('../models/User');

/**
 * getProfile — Get the current student's profile
 *
 * @route   GET /api/students/profile
 * @access  Protected (student only)
 */
const getProfile = async (req, res) => {
  try {
    // Find the user by ID, exclude the password
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * updateProfile — Update the student's profile information
 *
 * @route   PUT /api/students/profile
 * @access  Protected (student only)
 *
 * Allowed fields to update: name, phone, department, year, cgpa
 * Email, PRN, and role cannot be changed through this endpoint.
 */
const updateProfile = async (req, res) => {
  try {
    const { name, phone, department, year, cgpa } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update only the fields that were provided
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (department) user.department = department;
    if (year) user.year = year;
    if (cgpa !== undefined) user.cgpa = cgpa;

    // Save the updated user (this won't re-hash the password
    // because password wasn't modified — see User model pre-save hook)
    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      prn: updatedUser.prn,
      department: updatedUser.department,
      year: updatedUser.year,
      cgpa: updatedUser.cgpa,
      phone: updatedUser.phone,
      resume: updatedUser.resume,
    });
  } catch (error) {
    console.error('Update profile error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * uploadResume — Upload a resume file
 *
 * @route   POST /api/students/profile/resume
 * @access  Protected (student only)
 *
 * The file is handled by multer middleware (uploadMiddleware.js)
 * before reaching this controller. The file path is saved to the user's profile.
 */
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Save the file path (relative to the server root)
    user.resume = `/uploads/${req.file.filename}`;
    await user.save();

    res.json({
      message: 'Resume uploaded successfully',
      resume: user.resume,
    });
  } catch (error) {
    console.error('Upload resume error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadResume,
};
