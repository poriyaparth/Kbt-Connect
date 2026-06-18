/**
 * RegisterPage.jsx — Student Registration Page
 *
 * A comprehensive registration form for new students.
 * Collects personal info, academic details, and login credentials.
 * Features thorough validation with inline error messages.
 */

import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { HiUser, HiMail, HiLockClosed, HiEye, HiEyeOff, HiIdentification, HiPhone, HiAcademicCap } from 'react-icons/hi';

/**
 * InputField — Reusable form input with icon and error display
 */
const InputField = ({ icon: Icon, label, name, type = 'text', placeholder, value, onChange, error, ...props }) => (
  <div>
    <label htmlFor={name} className="form-label">{label}</label>
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 dark:text-slate-400" />
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input-field pl-10 ${error ? 'border-red-500 focus:ring-red-500/50' : ''}`}
        {...props}
      />
    </div>
    {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
  </div>
);

const RegisterPage = () => {
  const { register, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} replace />;
  }

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    prn: '',
    department: '',
    year: '',
    cgpa: '',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Department options
  const departments = [
    'Computer Science',
    'Information Technology',
    'Electronics & Telecommunication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
  ];

  /**
   * validate — Check all form fields
   * @returns {boolean} - true if all fields are valid
   */
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.toLowerCase().endsWith('@gmail.com')) {
      newErrors.email = 'Please enter a valid @gmail.com email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.prn.trim()) newErrors.prn = 'PRN is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.year) {
      newErrors.year = 'Year is required';
    } else if (formData.year < 1 || formData.year > 4) {
      newErrors.year = 'Year must be between 1 and 4';
    }
    if (!formData.cgpa && formData.cgpa !== 0) {
      newErrors.cgpa = 'CGPA is required';
    } else if (formData.cgpa < 0 || formData.cgpa > 10) {
      newErrors.cgpa = 'CGPA must be between 0 and 10';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * handleSubmit — Process the registration form
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);
    try {
      const { confirmPassword, ...userData } = formData;
      userData.year = parseInt(userData.year);
      userData.cgpa = parseFloat(userData.cgpa);

      await register(userData);
      toast.success('Registration successful! Welcome to KBT-Connect!');
      navigate('/student/dashboard');
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * handleChange — Update form state on input change
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Background decorations */}

      <div className="relative w-full max-w-2xl">
        <div className="glass-card p-8 animate-fade-in">
          {/* Header */}
          <div className="text-center mb-8">
            <img src="/kbt_icon.jpg" alt="KBT-Connect Logo" className="w-20 h-20 object-contain rounded-xl mx-auto mb-4 bg-white shadow-lg" />
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Create Your Account</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Join KBT-Connect and explore placement opportunities</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField icon={HiUser} label="Full Name" name="name" placeholder="Ex: Parth Poriya" value={formData.name} onChange={handleChange} error={errors.name} />
              <InputField icon={HiMail} label="Email Address" name="email" type="email" placeholder="xxx@gmail.com" value={formData.email} onChange={handleChange} error={errors.email} />
            </div>

            {/* Row 2: Password & Confirm */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="password" className="form-label">Password</label>
                <div className="relative">
                  <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 dark:text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 6 characters"
                    className={`input-field pl-10 pr-10 ${errors.password ? 'border-red-500 focus:ring-red-500/50' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:text-slate-200"
                  >
                    {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
              </div>
              <InputField icon={HiLockClosed} label="Confirm Password" name="confirmPassword" type="password" placeholder="Re-enter password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
            </div>

            {/* Row 3: PRN & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField icon={HiIdentification} label="PRN (Registration No.)" name="prn" placeholder="e.g., 2021BECS001" value={formData.prn} onChange={handleChange} error={errors.prn} />
              <InputField icon={HiPhone} label="Phone Number" name="phone" placeholder="e.g., 9876543210" value={formData.phone} onChange={handleChange} error={errors.phone} />
            </div>

            {/* Row 4: Department, Year, CGPA */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="department" className="form-label">Department</label>
                <div className="relative">
                  <HiAcademicCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 dark:text-slate-400" />
                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className={`input-field pl-10 appearance-none cursor-pointer ${errors.department ? 'border-red-500' : ''}`}
                  >
                    <option value="">Select</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                {errors.department && <p className="text-red-400 text-xs mt-1">{errors.department}</p>}
              </div>

              <div>
                <label htmlFor="year" className="form-label">Year</label>
                <input
                  type="number"
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="1-4"
                  min="1"
                  max="4"
                  className={`input-field ${errors.year ? 'border-red-500' : ''}`}
                />
                {errors.year && <p className="text-red-400 text-xs mt-1">{errors.year}</p>}
              </div>

              <div>
                <label htmlFor="cgpa" className="form-label">CGPA</label>
                <input
                  type="number"
                  id="cgpa"
                  name="cgpa"
                  value={formData.cgpa}
                  onChange={handleChange}
                  placeholder="0-10"
                  step="0.01"
                  min="0"
                  max="10"
                  className={`input-field ${errors.cgpa ? 'border-red-500' : ''}`}
                />
                {errors.cgpa && <p className="text-red-400 text-xs mt-1">{errors.cgpa}</p>}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-slate-500 dark:text-slate-400 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
