/**
 * ManageStudents.jsx — Admin Student Management Page
 *
 * Admin can view, search, and filter all registered students.
 * Clicking a student shows their full profile and application history.
 */

import { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import SearchFilterBar from '../../components/SearchFilterBar';
import Pagination from '../../components/Pagination';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';
import { HiX, HiDocumentText, HiExternalLink } from 'react-icons/hi';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [minCgpa, setMinCgpa] = useState('');

  // Student detail modal
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentApplications, setStudentApplications] = useState([]);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Fetch students
  useEffect(() => {
    fetchStudents();
  }, [currentPage, search, department, year, minCgpa]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, department, year, minCgpa]);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const params = { page: currentPage, limit: 10 };
      if (search) params.search = search;
      if (department) params.department = department;
      if (year) params.year = year;
      if (minCgpa) params.minCgpa = minCgpa;
      const data = await adminService.getStudents(params);
      setStudents(data.data);
      setTotalPages(data.totalPages);
    } catch (error) {
      toast.error('Failed to load students');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * viewStudent — Show student details and applications
   */
  const viewStudent = async (id) => {
    setLoadingDetail(true);
    setShowDetailModal(true);
    try {
      const data = await adminService.getStudentById(id);
      setSelectedStudent(data.student);
      setStudentApplications(data.applications);
    } catch (error) {
      toast.error('Failed to load student details');
      setShowDetailModal(false);
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleClearFilters = () => {
    setSearch('');
    setDepartment('');
    setYear('');
    setMinCgpa('');
    setCurrentPage(1);
  };

  const departments = [
    { value: 'Computer Science', label: 'Computer Science' },
    { value: 'Information Technology', label: 'Information Technology' },
    { value: 'Electronics & Telecommunication', label: 'E&TC' },
    { value: 'Mechanical Engineering', label: 'Mechanical' },
    { value: 'Civil Engineering', label: 'Civil' },
    { value: 'Electrical Engineering', label: 'Electrical' },
  ];

  return (
    <div className="page-container animate-fade-in">
      <h1 className="section-heading">Manage Students</h1>

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name or PRN..."
        filters={[
          {
            type: 'select',
            label: 'Department',
            value: department,
            onChange: setDepartment,
            options: departments,
          },
          {
            type: 'select',
            label: 'Year',
            value: year,
            onChange: setYear,
            options: [
              { value: '1', label: 'Year 1' },
              { value: '2', label: 'Year 2' },
              { value: '3', label: 'Year 3' },
              { value: '4', label: 'Year 4' },
            ],
          },
          {
            type: 'number',
            label: 'Min CGPA',
            value: minCgpa,
            onChange: setMinCgpa,
          },
        ]}
        onClear={handleClearFilters}
      />

      {isLoading ? (
        <Loader />
      ) : students.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-lg">No students found</p>
        </div>
      ) : (
        <div className="glass-card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>PRN</th>
                <th>Email</th>
                <th>Department</th>
                <th>Year</th>
                <th>CGPA</th>
                <th>Resume</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="font-medium text-slate-900 dark:text-slate-100">{student.name}</td>
                  <td>{student.prn}</td>
                  <td className="text-slate-500 dark:text-slate-400">{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>{student.cgpa}</td>
                  <td>
                    {student.resume ? (
                      <a
                        href={`${import.meta.env.VITE_API_URL?.replace('/api', '')}${student.resume}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-400 hover:text-primary-300 flex items-center gap-1"
                      >
                        <HiDocumentText className="w-4 h-4" /> View
                      </a>
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500 text-xs">Not uploaded</span>
                    )}
                  </td>
                  <td>
                    <button
                      onClick={() => viewStudent(student._id)}
                      className="text-sm text-primary-400 hover:text-primary-300 font-medium flex items-center gap-1"
                    >
                      <HiExternalLink className="w-4 h-4" /> Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />

      {/* Student Detail Modal */}
      {showDetailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-card p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Student Details</h2>
              <button onClick={() => setShowDetailModal(false)} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:text-slate-200">
                <HiX className="w-6 h-6" />
              </button>
            </div>

            {loadingDetail ? (
              <Loader />
            ) : selectedStudent ? (
              <div className="space-y-6">
                {/* Profile Info */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Name', value: selectedStudent.name },
                    { label: 'Email', value: selectedStudent.email },
                    { label: 'PRN', value: selectedStudent.prn },
                    { label: 'Phone', value: selectedStudent.phone },
                    { label: 'Department', value: selectedStudent.department },
                    { label: 'Year', value: selectedStudent.year },
                    { label: 'CGPA', value: selectedStudent.cgpa },
                    { label: 'Resume', value: selectedStudent.resume ? 'Uploaded' : 'Not uploaded' },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide">{item.label}</p>
                      <p className="text-slate-900 dark:text-slate-100 font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Applications */}
                {studentApplications.length > 0 && (
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-3">Applications ({studentApplications.length})</h3>
                    <div className="space-y-2">
                      {studentApplications.map((app) => (
                        <div key={app._id} className="bg-white dark:bg-slate-800 rounded-xl p-3 flex items-center justify-between">
                          <div>
                            <p className="text-slate-900 dark:text-slate-100 font-medium">{app.companyId?.companyName}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{app.companyId?.role} • {app.companyId?.package} LPA</p>
                          </div>
                          <StatusBadge status={app.status} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
