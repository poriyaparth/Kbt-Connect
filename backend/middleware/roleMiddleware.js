/**
 * roleMiddleware.js — Role-Based Access Control Middleware
 *
 * This middleware checks if the logged-in user has the required role
 * to access a specific route. It should be used AFTER the authMiddleware
 * (which sets req.user).
 *
 * How to use:
 *   router.post('/companies', protect, authorize('admin'), createCompany);
 *   This means: only logged-in users with role "admin" can create companies.
 */

/**
 * authorize — Creates a middleware that checks user role
 *
 * @param {...string} roles - One or more roles allowed to access the route
 * @returns {Function} - Express middleware function
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    // req.user is set by the authMiddleware (protect)
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // Check if the user's role is in the list of allowed roles
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Role '${req.user.role}' is not authorized for this action.`,
      });
    }

    // User has the right role, proceed to the route handler
    next();
  };
};

module.exports = { authorize };
