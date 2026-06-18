/**
 * Footer.jsx — Site Footer Component
 *
 * Displays at the bottom of every page with branding and links.
 */

import { Link } from 'react-router-dom';
import { HiHeart } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

const Footer = () => {
  const { user } = useAuth();

  if (user) {
    return null;
  }

  return (
    <footer className="bg-slate-100 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and tagline */}
          <div className="flex items-center gap-2">
            <img src="/kbt_icon.jpg" alt="Logo" className="w-8 h-8 rounded-md object-contain bg-white shadow-sm" />
            <span className="font-semibold gradient-text">KBT-Connect</span>
            <span className="text-slate-400 dark:text-slate-500 text-sm">— Student Placement Portal</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <Link to="/#about" className="hover:text-slate-800 dark:text-slate-200 transition-colors">About Us</Link>
            <Link to="/#contact" className="hover:text-slate-800 dark:text-slate-200 transition-colors">Contact Us</Link>
            <button onClick={() => alert('Privacy Policy is under preparation.')} className="hover:text-slate-800 dark:text-slate-200 transition-colors bg-transparent border-none p-0 cursor-pointer font-normal text-sm">Privacy Policy</button>
            <button onClick={() => alert('Terms of Service are under preparation.')} className="hover:text-slate-800 dark:text-slate-200 transition-colors bg-transparent border-none p-0 cursor-pointer font-normal text-sm">Terms of Service</button>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1 text-sm text-slate-400 dark:text-slate-500">
            <span>Made with</span>
            <HiHeart className="w-4 h-4 text-red-500" />
            <span>© {new Date().getFullYear()} KBT-Connect</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
