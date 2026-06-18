/**
 * ApplicationsPage.jsx — Student Applications Tracking Page
 *
 * Shows all applications the student has submitted,
 * with status badges and company details.
 */

import { useState, useEffect } from 'react';
import applicationService from '../../services/applicationService';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';
import {
  HiOfficeBuilding,
  HiBriefcase,
  HiCurrencyRupee,
  HiLocationMarker,
  HiCalendar,
} from 'react-icons/hi';

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');

  // Fetch applications on mount
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await applicationService.getMyApplications();
        setApplications(data);
      } catch (error) {
        toast.error('Failed to load applications');
      } finally {
        setIsLoading(false);
      }
    };
    fetchApplications();
  }, []);

  // Filter applications by status
  const filteredApplications = filterStatus
    ? applications.filter((a) => a.status === filterStatus)
    : applications;

  if (isLoading) return <Loader />;

  return (
    <div className="page-container animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="section-heading mb-0">My Applications</h1>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          {['', 'Applied', 'Under Review', 'Selected', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`text-sm px-3 py-1.5 rounded-lg transition-all duration-200 ${
                filterStatus === status
                  ? 'bg-primary-500 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-700'
              }`}
            >
              {status || 'All'}
            </button>
          ))}
        </div>
      </div>

      {filteredApplications.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-lg">No applications found</p>
          <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
            {filterStatus ? 'Try a different filter' : 'Start applying to companies!'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((app) => (
            <div key={app._id} className="glass-card p-6 hover:border-primary-500/20 transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <HiOfficeBuilding className="w-5 h-5 text-primary-400" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {app.companyId?.companyName}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <HiBriefcase className="w-4 h-4" />
                      {app.companyId?.role}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiCurrencyRupee className="w-4 h-4" />
                      {app.companyId?.package} LPA
                    </span>
                    <span className="flex items-center gap-1">
                      <HiLocationMarker className="w-4 h-4" />
                      {app.companyId?.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiCalendar className="w-4 h-4" />
                      Applied: {new Date(app.appliedDate).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                </div>

                <StatusBadge status={app.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicationsPage;
