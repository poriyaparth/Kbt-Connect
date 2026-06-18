/**
 * AuthContext.jsx — Authentication Context Provider
 *
 * This provides authentication state (user info, login status) to the entire app.
 * Any component can access the current user and auth functions using:
 *   const { user, login, logout, register } = useAuth();
 *
 * How it works:
 * 1. On app load, check localStorage for a saved user session
 * 2. Provide login, register, logout functions to all child components
 * 3. Store/clear user data in localStorage for persistence across page refreshes
 */

import { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';

// Create the context object
const AuthContext = createContext(null);

/**
 * AuthProvider — Wraps the app and provides auth state
 *
 * @param {Object} props - React component props
 * @param {ReactNode} props.children - Child components
 */
export const AuthProvider = ({ children }) => {
  // User state — null means not logged in
  const [user, setUser] = useState(null);
  // Loading state — true while checking for saved session
  const [loading, setLoading] = useState(true);

  /**
   * On mount, check if user data exists in localStorage
   * This keeps the user logged in across page refreshes
   */
  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        setUser(JSON.parse(userInfo));
      } catch (error) {
        console.error('Error parsing stored user info:', error);
        localStorage.removeItem('userInfo');
      }
    }
    setLoading(false);
  }, []);

  /**
   * login — Authenticate a user
   * @param {string} email - User's email
   * @param {string} password - User's password
   * @returns {Object} - User data with token
   */
  const login = async (email, password) => {
    const data = await authService.login({ email, password });
    setUser(data);
    localStorage.setItem('userInfo', JSON.stringify(data));
    return data;
  };

  /**
   * register — Create a new student account
   * @param {Object} userData - Registration form data
   * @returns {Object} - User data with token
   */
  const register = async (userData) => {
    const data = await authService.register(userData);
    setUser(data);
    localStorage.setItem('userInfo', JSON.stringify(data));
    return data;
  };

  /**
   * logout — Clear user session
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  /**
   * updateUser — Update the stored user data (after profile edit)
   * @param {Object} updatedData - New user data fields
   */
  const updateUser = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem('userInfo', JSON.stringify(newUser));
  };

  // Values available to all child components via useAuth()
  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * useAuth — Custom hook to access auth context
 *
 * Usage: const { user, login, logout } = useAuth();
 * @returns {Object} - Auth context values
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
