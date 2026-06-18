/**
 * AdminDashboard.jsx — Admin Dashboard Page
 *
 * Shows key statistics and a quick overview for administrators:
 * - Total students, companies, applications, and selected students
 * - Quick action links to management pages
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import adminService from '../../services/adminService';
import Loader from '../../components/Loader';
import {
  HiUserGroup,
  HiOfficeBuilding,
  HiDocumentText,
  HiCheckCircle,
  HiArrowRight,
  HiShieldCheck,
} from 'react-icons/hi';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dashboard stats on mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) return <Loader />;

  const statCards = [
    {
      icon: HiUserGroup,
      label: 'Total Students',
      value: stats?.totalStudents || 0,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-400',
    },
    {
      icon: HiOfficeBuilding,
      label: 'Total Companies',
      value: stats?.totalCompanies || 0,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-400',
    },
    {
      icon: HiDocumentText,
      label: 'Total Applications',
      value: stats?.totalApplications || 0,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
      textColor: 'text-orange-400',
    },
    {
      icon: HiCheckCircle,
      label: 'Students Selected',
      value: stats?.selectedStudents || 0,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-400',
    },
  ];

  return (
    <div className="page-container animate-fade-in">
      {/* Welcome Section */}
      <div className="glass-card p-8 mb-8 relative overflow-hidden">
        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 bg-primary-100 text-primary-600 dark:bg-slate-800 dark:text-primary-400 rounded-xl flex items-center justify-center">
            <HiShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Admin Dashboard
            </h1>
            <p className="text-slate-500 dark:text-slate-400">Welcome, {user?.name} • Manage the placement portal</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="stat-card group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
            </div>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{stat.value}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <h2 className="section-heading">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/admin/companies" className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center mb-3">
                <HiOfficeBuilding className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Manage Companies</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Add, edit, or remove company listings</p>
            </div>
            <HiArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
          </div>
        </Link>

        <Link to="/admin/students" className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center mb-3">
                <HiUserGroup className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Manage Students</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">View student profiles and resumes</p>
            </div>
            <HiArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
          </div>
        </Link>

        <Link to="/admin/applications" className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center mb-3">
                <HiDocumentText className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Manage Applications</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Review and update application statuses</p>
            </div>
            <HiArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
