/**
 * ManageCompanies.jsx — Admin Company Management Page
 *
 * Admin can:
 * - View all companies in a grid
 * - Add new companies via a modal form
 * - Edit existing companies
 * - Delete companies
 */

import { useState, useEffect } from 'react';
import companyService from '../../services/companyService';
import SearchFilterBar from '../../components/SearchFilterBar';
import Pagination from '../../components/Pagination';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';
import { HiPlus, HiX } from 'react-icons/hi';

const ManageCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '',
    role: '',
    package: '',
    eligibilityCgpa: '',
    description: '',
    location: '',
    lastDate: '',
    logo: null,
  });

  // Fetch companies
  useEffect(() => {
    fetchCompanies();
  }, [currentPage, search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const fetchCompanies = async () => {
    setIsLoading(true);
    try {
      const params = { page: currentPage, limit: 9 };
      if (search) params.search = search;
      const data = await companyService.getCompanies(params);
      setCompanies(data.data);
      setTotalPages(data.totalPages);
    } catch (error) {
      toast.error('Failed to load companies');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * openAddModal — Open the modal for adding a new company
   */
  const openAddModal = () => {
    setEditingCompany(null);
    setFormData({
      companyName: '',
      role: '',
      package: '',
      eligibilityCgpa: '',
      description: '',
      location: '',
      lastDate: '',
      logo: null,
    });
    setShowModal(true);
  };

  /**
   * openEditModal — Open the modal with existing company data
   */
  const openEditModal = (company) => {
    setEditingCompany(company);
    setFormData({
      companyName: company.companyName,
      role: company.role,
      package: company.package,
      eligibilityCgpa: company.eligibilityCgpa,
      description: company.description,
      location: company.location,
      lastDate: company.lastDate ? new Date(company.lastDate).toISOString().split('T')[0] : '',
      logo: null, // Don't prepopulate file input for editing, they can upload a new one
    });
    setShowModal(true);
  };

  /**
   * handleSubmit — Create or update a company
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.companyName || !formData.role || !formData.package || !formData.eligibilityCgpa || !formData.description || !formData.location || !formData.lastDate) {
      toast.error('All fields are required');
      return;
    }

    try {
      if (editingCompany) {
        await companyService.updateCompany(editingCompany._id, formData);
        toast.success('Company updated successfully!');
      } else {
        await companyService.createCompany(formData);
        toast.success('Company added successfully!');
      }
      setShowModal(false);
      fetchCompanies();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  /**
   * handleDelete — Delete a company after confirmation
   */
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this company?')) return;

    try {
      await companyService.deleteCompany(id);
      toast.success('Company deleted successfully!');
      fetchCompanies();
    } catch (error) {
      toast.error('Failed to delete company');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-heading mb-0">Manage Companies</h1>
        <button onClick={openAddModal} className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2">
          <HiPlus className="w-5 h-5" /> Add Company
        </button>
      </div>

      {/* Search */}
      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search companies..."
        onClear={() => setSearch('')}
      />

      {/* Companies Table */}
      {isLoading ? (
        <Loader />
      ) : companies.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-lg">No companies found</p>
        </div>
      ) : (
        <div className="glass-card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Package</th>
                <th>Min CGPA</th>
                <th>Location</th>
                <th>Deadline</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company) => (
                <tr key={company._id}>
                  <td className="font-medium text-slate-900 dark:text-slate-100">{company.companyName}</td>
                  <td>{company.role}</td>
                  <td>{company.package} LPA</td>
                  <td>{company.eligibilityCgpa}</td>
                  <td>{company.location}</td>
                  <td className={new Date(company.lastDate) < new Date() ? 'text-red-400' : ''}>
                    {formatDate(company.lastDate)}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button onClick={() => openEditModal(company)} className="text-sm text-primary-400 hover:text-primary-300 font-medium">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(company._id)} className="text-sm text-red-400 hover:text-red-300 font-medium">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {editingCompany ? 'Edit Company' : 'Add New Company'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:text-slate-200">
                <HiX className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="form-label">Company Name</label>
                <input type="text" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} className="input-field" placeholder="e.g., TCS" />
              </div>

              <div>
                <label className="form-label">Job Role</label>
                <input type="text" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="input-field" placeholder="e.g., Software Engineer" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Package (LPA)</label>
                  <input type="number" value={formData.package} onChange={(e) => setFormData({ ...formData, package: e.target.value })} className="input-field" placeholder="e.g., 8" step="0.1" />
                </div>
                <div>
                  <label className="form-label">Min CGPA Required</label>
                  <input type="number" value={formData.eligibilityCgpa} onChange={(e) => setFormData({ ...formData, eligibilityCgpa: e.target.value })} className="input-field" placeholder="e.g., 7" step="0.1" min="0" max="10" />
                </div>
              </div>

              <div>
                <label className="form-label">Description</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field min-h-[100px] resize-y" placeholder="Job description and requirements..." />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Location</label>
                  <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="input-field" placeholder="e.g., Bangalore" />
                </div>
                <div>
                  <label className="form-label">Application Deadline</label>
                  <input type="date" value={formData.lastDate} onChange={(e) => setFormData({ ...formData, lastDate: e.target.value })} className="input-field" />
                </div>
              </div>

              <div>
                <label className="form-label">Company Logo</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, logo: e.target.files[0] })} 
                  className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" 
                />
                {editingCompany && editingCompany.logo && !formData.logo && (
                  <p className="text-xs text-slate-500 mt-2">Current logo: <a href={editingCompany.logo} target="_blank" rel="noreferrer" className="text-primary-500 hover:underline">View</a>. Uploading a new one will replace it.</p>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1">
                  {editingCompany ? 'Update Company' : 'Add Company'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCompanies;
