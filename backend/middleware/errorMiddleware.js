/**
 * errorMiddleware.js — Centralized Error Handler
 *
 * This middleware catches any errors thrown in route handlers or other middleware.
 * Instead of crashing the server, it sends a clean JSON error response.
 *
 * How it works:
 * - If an error is thrown anywhere in a route handler, Express passes it here.
 * - We check the status code (default to 500 if not set) and send the error message.
 * - In development, we also include the error stack trace for debugging.
 */

/**
 * errorHandler — Formats and sends error responses
 *
 * @param {Error} err - The error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const errorHandler = (err, req, res, next) => {
  // If status code is 200 (default), change it to 500 (server error)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message,
    // Only show the error stack in development mode (not in production)
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { errorHandler };
