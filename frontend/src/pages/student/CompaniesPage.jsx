/**
 * CompaniesPage.jsx — Student Companies Page
 *
 * Lists all available companies with search, filter, and pagination.
 * Students can apply to companies directly from this page.
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import companyService from '../../services/companyService';
import applicationService from '../../services/applicationService';
import CompanyCard from '../../components/CompanyCard';
import SearchFilterBar from '../../components/SearchFilterBar';
import Pagination from '../../components/Pagination';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';

const CompaniesPage = () => {
  const { user } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [appliedCompanies, setAppliedCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Filter states
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [minPackage, setMinPackage] = useState('');

  // Fetch companies and applied list
  useEffect(() => {
    fetchCompanies();
    fetchAppliedCompanies();
  }, [currentPage, search, location, minPackage]);

  /**
   * fetchCompanies — Load companies with current filters
   */
  const fetchCompanies = async () => {
    setIsLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 9,
      };
      if (search) params.search = search;
      if (location) params.location = location;
      if (minPackage) params.minPackage = minPackage;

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
   * fetchAppliedCompanies — Get list of companies the student has already applied to
   */
  const fetchAppliedCompanies = async () => {
    try {
      const apps = await applicationService.getMyApplications();
      setAppliedCompanies(apps.map((a) => a.companyId?._id));
    } catch (error) {
      console.error('Error fetching applied companies:', error);
    }
  };

  /**
   * handleApply — Apply to a company
   */
  const handleApply = async (companyId) => {
    try {
      await applicationService.applyToCompany(companyId);
      toast.success('Application submitted successfully!');
      setAppliedCompanies((prev) => [...prev, companyId]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to apply');
    }
  };

  /**
   * handleClearFilters — Reset all search and filter values
   */
  const handleClearFilters = () => {
    setSearch('');
    setLocation('');
    setMinPackage('');
    setCurrentPage(1);
  };

  // Debounced search — reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, location, minPackage]);

  return (
    <div className="page-container animate-fade-in">
      <h1 className="section-heading">Available Companies</h1>

      {/* Search & Filters */}
      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search companies by name..."
        filters={[
          {
            type: 'text',
            label: 'Location',
            value: location,
            onChange: setLocation,
          },
          {
            type: 'number',
            label: 'Min Package (LPA)',
            value: minPackage,
            onChange: setMinPackage,
          },
        ]}
        onClear={handleClearFilters}
      />

      {/* Company Grid */}
      {isLoading ? (
        <Loader />
      ) : companies.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-lg">No companies found</p>
          <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <CompanyCard
              key={company._id}
              company={company}
              onApply={handleApply}
              hasApplied={appliedCompanies.includes(company._id)}
              isAdmin={false}
              isEligible={user?.cgpa >= company.eligibilityCgpa}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default CompaniesPage;
