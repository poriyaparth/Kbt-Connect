/**
 * Navbar.jsx — Navigation Bar Component
 *
 * A responsive navigation bar that shows different links based on:
 * - Whether the user is logged in
 * - The user's role (student or admin)
 *
 * Features:
 * - Glassmorphism design
 * - Mobile hamburger menu
 * - Active link highlighting
 * - Smooth logout
 */

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { HiMenu, HiX, HiLogout, HiUser, HiSun, HiMoon } from 'react-icons/hi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  /**
   * handleLogout — Clears session and redirects to home
   */
  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  /**
   * isActive — Check if the current path matches a link
   * @param {string} path - The link path to check
   * @returns {boolean}
   */
  const isActive = (path) => location.pathname === path;

  /**
   * getLinkClass — Get CSS classes for a nav link (active vs inactive)
   */
  const getLinkClass = (path) => {
    return `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
      isActive(path)
        ? 'bg-primary-500/20 text-primary-400'
        : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:bg-slate-700/50'
    }`;
  };

  // Define navigation links based on user role
  const getNavLinks = () => {
    if (!user) {
      return [
        { path: '/', label: 'Home' },
        { path: '/#about', label: 'About Us' },
        { path: '/#contact', label: 'Contact Us' },
      ];
    }

    if (user.role === 'admin') {
      return [
        { path: '/admin/dashboard', label: 'Dashboard' },
        { path: '/admin/companies', label: 'Companies' },
        { path: '/admin/students', label: 'Students' },
        { path: '/admin/applications', label: 'Applications' },
      ];
    }

    // Student links
    return [
      { path: '/student/dashboard', label: 'Dashboard' },
      { path: '/student/companies', label: 'Companies' },
      { path: '/student/applications', label: 'My Applications' },
      { path: '/student/profile', label: 'Profile' },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/kbt_icon.jpg" alt="Logo" className="w-9 h-9 rounded-md object-contain bg-white group-hover:scale-110 transition-transform duration-300 shadow-sm" />
            <span className="text-lg font-bold gradient-text">KBT-Connect</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={getLinkClass(link.path)}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth & Theme Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
            </button>
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <div className="w-8 h-8 bg-primary-100 text-primary-600 dark:bg-slate-800 dark:text-primary-400 rounded-full flex items-center justify-center">
                    <HiUser className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{user.name}</span>
                  <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-0.5 rounded-full border border-primary-500/30">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-red-400 transition-colors duration-300"
                >
                  <HiLogout className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm py-2 px-4">
                  Login
                </Link>
                <Link to="/register" className="btn-success text-sm py-2 px-4">
                  Register
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
            </button>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 transition-colors"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block ${getLinkClass(link.path)}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              {user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300">
                    <HiUser className="w-4 h-4" />
                    <span>{user.name}</span>
                    <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-0.5 rounded-full">
                      {user.role}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-white dark:bg-slate-800 rounded-lg transition-colors"
                  >
                    <HiLogout className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    to="/login"
                    className="block w-full text-center btn-secondary text-sm py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                    <Link
                      to="/register"
                      className="block w-full text-center btn-success text-sm py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      Register
                    </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
