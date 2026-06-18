/**
 * App.jsx — Main Application Component
 *
 * Sets up React Router with all routes and wraps the app
 * with the AuthProvider for global auth state.
 *
 * Route structure:
 * - Public:  /, /login, /register
 * - Student: /student/dashboard, /student/profile, /student/companies, /student/applications
 * - Admin:   /admin/dashboard, /admin/companies, /admin/students, /admin/applications
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Student pages
import StudentDashboard from './pages/student/StudentDashboard';
import ProfilePage from './pages/student/ProfilePage';
import CompaniesPage from './pages/student/CompaniesPage';
import ApplicationsPage from './pages/student/ApplicationsPage';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCompanies from './pages/admin/ManageCompanies';
import ManageStudents from './pages/admin/ManageStudents';
import ManageApplications from './pages/admin/ManageApplications';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
          {/* Navigation bar — shown on all pages */}
          <Navbar />

          {/* Main content area */}
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Student Routes — protected, student role only */}
              <Route
                path="/student/dashboard"
                element={
                  <ProtectedRoute role="student">
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/profile"
                element={
                  <ProtectedRoute role="student">
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/companies"
                element={
                  <ProtectedRoute role="student">
                    <CompaniesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/applications"
                element={
                  <ProtectedRoute role="student">
                    <ApplicationsPage />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes — protected, admin role only */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute role="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/companies"
                element={
                  <ProtectedRoute role="admin">
                    <ManageCompanies />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/students"
                element={
                  <ProtectedRoute role="admin">
                    <ManageStudents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/applications"
                element={
                  <ProtectedRoute role="admin">
                    <ManageApplications />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>

          {/* Footer — shown on all pages */}
          <Footer />
        </div>

        {/* Toast notifications container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="system"
        />
      </Router>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
