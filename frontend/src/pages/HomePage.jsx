/**
 * HomePage.jsx — Landing Page
 *
 * The first page visitors see. Contains:
 * - A hero section with a compelling headline and CTA buttons
 * - Feature highlights showing what the platform offers
 * - Statistics section
 */

import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiAcademicCap,
  HiOfficeBuilding,
  HiDocumentText,
  HiChartBar,
  HiShieldCheck,
  HiLightningBolt,
  HiArrowRight,
  HiMail,
  HiPhone,
  HiLocationMarker,
} from 'react-icons/hi';

const HomePage = () => {
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  // Redirect logged-in users to their dashboard
  const getDashboardLink = () => {
    if (!user) return '/register';
    return user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard';
  };

  const features = [
    {
      icon: HiOfficeBuilding,
      title: 'Browse Companies',
      description: 'Explore placement opportunities from top companies visiting your campus.',
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    },
    {
      icon: HiDocumentText,
      title: 'Easy Applications',
      description: 'Apply to companies with a single click. Upload your resume and track your progress.',
      color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    },
    {
      icon: HiChartBar,
      title: 'Track Status',
      description: 'Monitor your application status in real-time from Applied to Selected.',
      color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400',
    },
    {
      icon: HiShieldCheck,
      title: 'Admin Controls',
      description: 'Admins can manage companies, review applications, and track placement statistics.',
      color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
    },
    {
      icon: HiAcademicCap,
      title: 'Profile Management',
      description: 'Maintain your academic profile, upload resumes, and keep your information up-to-date.',
      color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400',
    },
    {
      icon: HiLightningBolt,
      title: 'Smart Filters',
      description: 'Find the right opportunity with powerful search, filter by package, location, and eligibility.',
      color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient decorations */}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-primary-300">Student Placement Management System</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight text-slate-900 dark:text-slate-100">
              Placement Management<br />Software
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10">
              KBT-Connect bridges the gap between talented students and top companies.
              Browse opportunities, apply seamlessly, and track your placement journey.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={getDashboardLink()}
                className="btn-primary text-base py-3 px-6 flex items-center gap-2 group"
              >
                {user ? 'Go to Dashboard' : 'See How It Works'}
              </Link>
              {!user && (
                <Link to="/login" className="btn-secondary text-base py-3 px-6">
                  Talk to an Advisor
                </Link>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-16">
              {[
                { value: '100+', label: 'Companies' },
                { value: '1000+', label: 'Students' },
                { value: '500+', label: 'Placements' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-tight">
              See What Placement Management Software Changes at Your Institution
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
              A complete platform for students and administrators to streamline the placement process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-slate-50/50 dark:bg-slate-900/30 border-t border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Image or Visual Representation */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1">
                <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider">About KBT-Connect</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                Bridging the Gap Between Academics and Industry
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
                KBT-Connect is the official placement portal of KBT College. Developed with a vision of creating a seamless, paperless, and transparent recruitment experience, the portal connects graduating students directly with top-tier hiring organizations.
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                Our platform streamlines the entire lifecycle of training and placements — from company onboarding and job posting to candidate eligibility evaluation, applications, and selection updates.
              </p>
            </div>

            {/* Right Column: Values or Pillars */}
            <div className="space-y-6">
              <div className="glass-card p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <HiShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Trust & Transparency</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">All job announcements, eligibility criteria, and selection rounds are updated in real-time with total transparency.</p>
                </div>
              </div>

              <div className="glass-card p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <HiAcademicCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Empowering Careers</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Providing training updates, eligibility matching, and profile dashboards to help students land their dream job.</p>
                </div>
              </div>

              <div className="glass-card p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <HiLightningBolt className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Efficient Placement Cell</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Helping placement officers run parallel recruitment drives, extract student lists, and maintain records effortlessly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-tight">
              Get in Touch with Placement Cell
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
              Have questions regarding recruitment drives, eligibility rules, or corporate onboarding? Contact us.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left side: Contact Info (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="glass-card p-8 space-y-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Campus Placement Office</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Our team is available Monday to Friday from 9:00 AM to 5:00 PM for inquiries.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 flex items-center justify-center shrink-0">
                      <HiLocationMarker className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Office Address</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        KBT College Campus, Gangapur Road,<br />Nashik, Maharashtra - 422013
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 flex items-center justify-center shrink-0">
                      <HiMail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</h4>
                      <a href="mailto:placement@kbtcollege.edu.in" className="text-sm text-primary-500 hover:underline mt-0.5 block">
                        placement@kbtcollege.edu.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 flex items-center justify-center shrink-0">
                      <HiPhone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number</h4>
                      <a href="tel:+912532571439" className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 block">
                        +91 (253) 257-1439
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Contact Form (7 cols) */}
            <div className="lg:col-span-7">
              <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); e.target.reset(); }} className="glass-card p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      placeholder="Write your name"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      placeholder="xxx@gmail.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="contact-subject"
                    required
                    placeholder="Inquiry about Recruitment Drive"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows="4"
                    placeholder="Write your message here..."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-3 rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Ready to start your{' '}
                <span className="gradient-text">placement journey?</span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg mb-8 max-w-xl mx-auto">
                Join KBT-Connect today and take the first step towards your dream career.
              </p>
              {!user && (
                <Link
                  to="/register"
                  className="btn-primary text-lg py-3.5 px-10 inline-flex items-center gap-2"
                >
                  Create Your Account
                  <HiArrowRight className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
