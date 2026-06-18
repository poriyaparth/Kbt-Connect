/**
 * authController.js — Authentication Controller
 *
 * Handles user registration, login, and fetching the current user's profile.
 * - register: Creates a new student account
 * - login: Authenticates a user (student or admin) and returns a JWT
 * - getMe: Returns the currently logged-in user's details
 */

const { validationResult, body } = require('express-validator');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');

/**
 * Validation rules for registration
 * These are used as middleware in the route definition.
 */
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .custom((value) => {
      if (!value.toLowerCase().endsWith('@gmail.com')) {
        throw new Error('Email must be a @gmail.com address');
      }
      return true;
    }),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('prn').trim().notEmpty().withMessage('PRN is required'),
  body('department').trim().notEmpty().withMessage('Department is required'),
  body('year')
    .isInt({ min: 1, max: 4 })
    .withMessage('Year must be between 1 and 4'),
  body('cgpa')
    .isFloat({ min: 0, max: 10 })
    .withMessage('CGPA must be between 0 and 10'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^\d{10}$/)
    .withMessage('Phone number must be exactly 10 digits'),
];

/**
 * Validation rules for login
 */
const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

/**
 * register — Create a new student account
 *
 * @route   POST /api/auth/register
 * @access  Public
 *
 * Steps:
 * 1. Validate input fields
 * 2. Check if email or PRN already exists
 * 3. Create the user in the database
 * 4. Return user data with a JWT token
 */
const register = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { name, email, password, prn, department, year, cgpa, phone } = req.body;

    // Check if a user with this email already exists
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Check if a user with this PRN already exists
    const prnExists = await User.findOne({ prn });
    if (prnExists) {
      return res.status(400).json({ message: 'PRN already registered' });
    }

    // Create the new user (password is auto-hashed by the User model pre-save hook)
    const user = await User.create({
      name,
      email,
      password,
      role: 'student',
      prn,
      department,
      year,
      cgpa,
      phone,
    });

    // Send a welcome email (non-blocking)
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #0066FF;">Welcome to KBT-Connect!</h2>
        <p>Hi ${name},</p>
        <p>Your student account has been successfully created. We are thrilled to have you onboard.</p>
        <p>You can now log in using your email address (<strong>${email}</strong>) to browse placement opportunities, apply for jobs, and track your application status.</p>
        <br />
        <p>Best Regards,</p>
        <p><strong>The KBT-Connect Placement Team</strong></p>
      </div>
    `;

    sendEmail({
      to: user.email,
      subject: 'Welcome to KBT-Connect - Registration Successful!',
      html: emailHtml,
    });

    // Send back user data and JWT token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      prn: user.prn,
      department: user.department,
      year: user.year,
      cgpa: user.cgpa,
      phone: user.phone,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

/**
 * login — Authenticate a user and return a JWT
 *
 * @route   POST /api/auth/login
 * @access  Public
 *
 * Steps:
 * 1. Validate input
 * 2. Find user by email
 * 3. Compare password with stored hash
 * 4. Return user data with a JWT token
 */
const login = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { email, password } = req.body;

    // Find the user by email
    const user = await User.findOne({ email });

    // Check if user exists and password matches
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        prn: user.prn,
        department: user.department,
        year: user.year,
        cgpa: user.cgpa,
        phone: user.phone,
        resume: user.resume,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

/**
 * getMe — Get the currently logged-in user's details
 *
 * @route   GET /api/auth/me
 * @access  Protected (requires JWT)
 *
 * The user is already attached to req.user by the authMiddleware.
 */
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('GetMe error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  register,
  registerValidation,
  login,
  loginValidation,
  getMe,
};
