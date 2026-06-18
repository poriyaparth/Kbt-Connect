/**
 * ProfilePage.jsx — Student Profile Page
 *
 * Shows the student's profile information with edit capability.
 * Also allows uploading/replacing their resume.
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { toast } from 'react-toastify';
import Loader from '../../components/Loader';
import {
  HiUser,
  HiMail,
  HiIdentification,
  HiPhone,
  HiAcademicCap,
  HiDocumentText,
  HiPencil,
  HiCheck,
  HiX,
  HiUpload,
} from 'react-icons/hi';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editData, setEditData] = useState({});

  // Fetch profile on mount
  useEffect(() => {
    fetchProfile();
  }, []);

  /**
   * fetchProfile — Load the student's profile from the API
   */
  const fetchProfile = async () => {
    try {
      const response = await api.get('/students/profile');
      setProfile(response.data);
      setEditData({
        name: response.data.name,
        phone: response.data.phone,
        department: response.data.department,
        year: response.data.year,
        cgpa: response.data.cgpa,
      });
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * handleSave — Save profile edits
   */
  const handleSave = async () => {
    try {
      const response = await api.put('/students/profile', editData);
      setProfile(response.data);
      updateUser(response.data);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  /**
   * handleResumeUpload — Upload a resume file
   */
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Only PDF and DOC/DOCX files are allowed');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);

    setIsUploading(true);
    try {
      const response = await api.post('/students/profile/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProfile((prev) => ({ ...prev, resume: response.data.resume }));
      updateUser({ resume: response.data.resume });
      toast.success('Resume uploaded successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload resume');
    } finally {
      setIsUploading(false);
    }
  };

  if (isLoading) return <Loader />;

  const departments = [
    'Computer Science',
    'Information Technology',
    'Electronics & Telecommunication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
  ];

  return (
    <div className="page-container animate-fade-in">
      <h1 className="section-heading">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Personal Information</h2>
              {!isEditing ? (
                <button onClick={() => setIsEditing(true)} className="btn-secondary text-sm py-2 px-4 flex items-center gap-1.5">
                  <HiPencil className="w-4 h-4" /> Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={handleSave} className="btn-primary text-sm py-2 px-4 flex items-center gap-1.5">
                    <HiCheck className="w-4 h-4" /> Save
                  </button>
                  <button onClick={() => setIsEditing(false)} className="btn-secondary text-sm py-2 px-4 flex items-center gap-1.5">
                    <HiX className="w-4 h-4" /> Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <HiUser className="w-4 h-4" /> Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <p className="text-slate-900 dark:text-slate-100 font-medium">{profile?.name}</p>
                )}
              </div>

              {/* Email (non-editable) */}
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <HiMail className="w-4 h-4" /> Email
                </label>
                <p className="text-slate-900 dark:text-slate-100 font-medium">{profile?.email}</p>
              </div>

              {/* PRN (non-editable) */}
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <HiIdentification className="w-4 h-4" /> PRN
                </label>
                <p className="text-slate-900 dark:text-slate-100 font-medium">{profile?.prn}</p>
              </div>

              {/* Phone */}
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <HiPhone className="w-4 h-4" /> Phone
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <p className="text-slate-900 dark:text-slate-100 font-medium">{profile?.phone}</p>
                )}
              </div>

              {/* Department */}
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <HiAcademicCap className="w-4 h-4" /> Department
                </label>
                {isEditing ? (
                  <select
                    value={editData.department}
                    onChange={(e) => setEditData({ ...editData, department: e.target.value })}
                    className="input-field appearance-none cursor-pointer"
                  >
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                ) : (
                  <p className="text-slate-900 dark:text-slate-100 font-medium">{profile?.department}</p>
                )}
              </div>

              {/* Year */}
              <div>
                <label className="form-label">Year</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.year}
                    onChange={(e) => setEditData({ ...editData, year: parseInt(e.target.value) })}
                    min="1"
                    max="4"
                    className="input-field"
                  />
                ) : (
                  <p className="text-slate-900 dark:text-slate-100 font-medium">Year {profile?.year}</p>
                )}
              </div>

              {/* CGPA */}
              <div>
                <label className="form-label">CGPA</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.cgpa}
                    onChange={(e) => setEditData({ ...editData, cgpa: parseFloat(e.target.value) })}
                    min="0"
                    max="10"
                    step="0.01"
                    className="input-field"
                  />
                ) : (
                  <p className="text-slate-900 dark:text-slate-100 font-medium">{profile?.cgpa}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Resume Card */}
        <div>
          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <HiDocumentText className="w-5 h-5 text-primary-400" />
              Resume
            </h2>

            {profile?.resume ? (
              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-300 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center">
                      <HiDocumentText className="w-5 h-5 text-primary-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-800 dark:text-slate-200 font-medium truncate">Resume uploaded</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">Click to view</p>
                    </div>
                  </div>
                </div>
                <a
                  href={`${import.meta.env.VITE_API_URL?.replace('/api', '')}${profile.resume}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full text-sm py-2 text-center block"
                >
                  View Resume
                </a>
              </div>
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">No resume uploaded yet</p>
            )}

            {/* Upload button */}
            <label className="btn-primary w-full text-sm py-2.5 mt-4 flex items-center justify-center gap-2 cursor-pointer">
              {isUploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Uploading...
                </>
              ) : (
                <>
                  <HiUpload className="w-4 h-4" />
                  {profile?.resume ? 'Replace Resume' : 'Upload Resume'}
                </>
              )}
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="hidden"
                disabled={isUploading}
              />
            </label>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 text-center">PDF, DOC, DOCX (max 5MB)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
