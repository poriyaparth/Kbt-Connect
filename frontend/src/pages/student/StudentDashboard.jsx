/**
 * StudentDashboard.jsx — Student Dashboard Page
 *
 * The main landing page for logged-in students.
 * Shows a welcome message and quick stats about their applications.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import applicationService from '../../services/applicationService';
import Loader from '../../components/Loader';
import {
  HiOfficeBuilding,
  HiDocumentText,
  HiCheckCircle,
  HiClock,
  HiArrowRight,
  HiUser,
} from 'react-icons/hi';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch student's applications on mount
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await applicationService.getMyApplications();
        setApplications(data);
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchApplications();
  }, []);

  // Calculate stats from applications
  const stats = {
    total: applications.length,
    applied: applications.filter((a) => a.status === 'Applied').length,
    underReview: applications.filter((a) => a.status === 'Under Review').length,
    selected: applications.filter((a) => a.status === 'Selected').length,
    rejected: applications.filter((a) => a.status === 'Rejected').length,
  };

  if (isLoading) return <Loader />;

  return (
    <div className="page-container animate-fade-in">
      {/* Welcome Section */}
      <div className="glass-card p-8 mb-8 relative overflow-hidden">
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-primary-100 text-primary-600 dark:bg-slate-800 dark:text-primary-400 rounded-xl flex items-center justify-center">
              <HiUser className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Welcome back, <span className="gradient-text">{user?.name}</span>!
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                {user?.department} • Year {user?.year} • CGPA: {user?.cgpa}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="stat-card">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
            <HiDocumentText className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.total}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Applications</p>
        </div>

        <div className="stat-card">
          <div className="w-10 h-10 bg-yellow-500/10 rounded-xl flex items-center justify-center">
            <HiClock className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.underReview}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Under Review</p>
        </div>

        <div className="stat-card">
          <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
            <HiCheckCircle className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.selected}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Selected</p>
        </div>

        <div className="stat-card">
          <div className="w-10 h-10 bg-primary-500/10 rounded-xl flex items-center justify-center">
            <HiOfficeBuilding className="w-5 h-5 text-primary-400" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.applied}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Pending</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Link to="/student/companies" className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Browse Companies</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Find new placement opportunities</p>
            </div>
            <HiArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
          </div>
        </Link>

        <Link to="/student/applications" className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">My Applications</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Track your application status</p>
            </div>
            <HiArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
          </div>
        </Link>

        <Link to="/student/profile" className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">My Profile</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Update your details & resume</p>
            </div>
            <HiArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </div>

      {/* Recent Applications */}
      {applications.length > 0 && (
        <div>
          <h2 className="section-heading">Recent Applications</h2>
          <div className="glass-card overflow-hidden">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Package</th>
                  <th>Status</th>
                  <th>Applied On</th>
                </tr>
              </thead>
              <tbody>
                {applications.slice(0, 5).map((app) => (
                  <tr key={app._id}>
                    <td className="font-medium text-slate-900 dark:text-slate-100">{app.companyId?.companyName}</td>
                    <td>{app.companyId?.role}</td>
                    <td>{app.companyId?.package} LPA</td>
                    <td>
                      <span className={`badge ${
                        app.status === 'Selected' ? 'badge-selected' :
                        app.status === 'Rejected' ? 'badge-rejected' :
                        app.status === 'Under Review' ? 'badge-review' :
                        'badge-applied'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="text-slate-500 dark:text-slate-400">
                      {new Date(app.appliedDate).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
