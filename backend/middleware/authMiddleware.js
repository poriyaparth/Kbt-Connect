/**
 * authMiddleware.js — JWT Authentication Middleware
 *
 * This middleware protects routes that require a logged-in user.
 * It checks for a JWT token in the Authorization header,
 * verifies it, and attaches the user object to the request.
 *
 * How to use: Add `protect` to any route that needs authentication.
 * Example: router.get('/profile', protect, getProfile);
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * protect — Verifies the JWT token and loads the user
 *
 * Expected header format: Authorization: Bearer <token>
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const protect = async (req, res, next) => {
  let token;

  // Check if the Authorization header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract the token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];

      // Verify the token using our secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by ID from the token, exclude the password field
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }

      // Move to the next middleware or route handler
      next();
    } catch (error) {
      console.error('Auth middleware error:', error.message);
      return res.status(401).json({ message: 'Not authorized, token invalid' });
    }
  } else {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };
