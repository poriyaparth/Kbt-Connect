/**
 * ProtectedRoute.jsx — Route Guard Component
 *
 * Wraps routes that require authentication and/or a specific role.
 * - If the user is not logged in, redirect to the login page
 * - If the user doesn't have the required role, redirect to home page
 *
 * Usage in App.jsx:
 *   <Route path="/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
 */

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

/**
 * ProtectedRoute — Guards routes based on auth and role
 *
 * @param {Object} props
 * @param {ReactNode} props.children - The protected component to render
 * @param {string} props.role - Required role ('student' or 'admin'), optional
 */
const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  // Show loader while checking auth state
  if (loading) {
    return <Loader />;
  }

  // If not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If a specific role is required and user doesn't have it, redirect to home
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // User is authorized — render the protected component
  return children;
};

export default ProtectedRoute;
