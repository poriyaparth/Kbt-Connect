/**
 * ManageApplications.jsx — Admin Application Management Page
 *
 * Admin can view all applications and update their status.
 * Supports filtering by status and company, with pagination.
 */

import { useState, useEffect } from 'react';
import applicationService from '../../services/applicationService';
import StatusBadge from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';

const ManageApplications = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterStatus, setFilterStatus] = useState('');

  // Fetch applications
  useEffect(() => {
    fetchApplications();
  }, [currentPage, filterStatus]);

  const fetchApplications = async () => {
    setIsLoading(true);
    try {
      const params = { page: currentPage, limit: 10 };
      if (filterStatus) params.status = filterStatus;
      const data = await applicationService.getAllApplications(params);
      setApplications(data.data);
      setTotalPages(data.totalPages);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * handleStatusChange — Update an application's status
   */
  const handleStatusChange = async (appId, newStatus) => {
    try {
      await applicationService.updateStatus(appId, newStatus);
      toast.success(`Status updated to "${newStatus}"`);
      fetchApplications();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const statuses = ['Applied', 'Under Review', 'Selected', 'Rejected'];

  return (
    <div className="page-container animate-fade-in">
      <h1 className="section-heading">Manage Applications</h1>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <button
          onClick={() => { setFilterStatus(''); setCurrentPage(1); }}
          className={`text-sm px-4 py-2 rounded-lg transition-all duration-200 ${
            !filterStatus ? 'bg-primary-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-700'
          }`}
        >
          All
        </button>
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => { setFilterStatus(status); setCurrentPage(1); }}
            className={`text-sm px-4 py-2 rounded-lg transition-all duration-200 ${
              filterStatus === status ? 'bg-primary-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-700'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Applications Table */}
      {isLoading ? (
        <Loader />
      ) : applications.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-lg">No applications found</p>
        </div>
      ) : (
        <div className="glass-card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>PRN</th>
                <th>Company</th>
                <th>Role</th>
                <th>Package</th>
                <th>Status</th>
                <th>Applied On</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td className="font-medium text-slate-900 dark:text-slate-100">{app.studentId?.name}</td>
                  <td className="text-slate-500 dark:text-slate-400">{app.studentId?.prn}</td>
                  <td className="font-medium text-slate-900 dark:text-slate-100">{app.companyId?.companyName}</td>
                  <td>{app.companyId?.role}</td>
                  <td>{app.companyId?.package} LPA</td>
                  <td><StatusBadge status={app.status} /></td>
                  <td className="text-slate-500 dark:text-slate-400">
                    {new Date(app.appliedDate || app.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td>
                    <select
                      value={app.status}
                      onChange={(e) => handleStatusChange(app._id, e.target.value)}
                      className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 cursor-pointer"
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </div>
  );
};

export default ManageApplications;
