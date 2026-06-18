/**
 * CompanyCard.jsx — Company Display Card Component
 *
 * A visually rich card showing company details with an apply button.
 * Used on the student Companies page and admin Manage Companies page.
 */

import { HiLocationMarker, HiCurrencyRupee, HiAcademicCap, HiCalendar, HiBriefcase } from 'react-icons/hi';

/**
 * CompanyCard — Displays company info in a card layout
 *
 * @param {Object} props
 * @param {Object} props.company - Company data
 * @param {Function} props.onApply - Called when student clicks Apply (optional)
 * @param {Function} props.onEdit - Called when admin clicks Edit (optional)
 * @param {Function} props.onDelete - Called when admin clicks Delete (optional)
 * @param {boolean} props.hasApplied - Whether the student has already applied
 * @param {boolean} props.isAdmin - Whether the viewer is an admin
 * @param {boolean} props.isEligible - Whether the student meets CGPA requirement
 */
const CompanyCard = ({ company, onApply, onEdit, onDelete, hasApplied, isAdmin, isEligible = true }) => {
  // Check if application deadline has passed
  const isExpired = new Date(company.lastDate) < new Date();

  // Format date for display
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          {company.logo ? (
            <img src={company.logo} alt={`${company.companyName} logo`} className="w-12 h-12 rounded-lg object-contain bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center font-bold text-xl">
              {company.companyName.charAt(0)}
            </div>
          )}
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary-400 transition-colors duration-300">
              {company.companyName}
            </h3>
            <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-1">
              <HiBriefcase className="w-4 h-4" />
              <span>{company.role}</span>
            </div>
          </div>
        </div>
        {isExpired && (
          <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full border border-red-500/30">
            Closed
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
        {company.description}
      </p>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-8 h-8 bg-accent-500/10 rounded-lg flex items-center justify-center">
            <HiCurrencyRupee className="w-4 h-4 text-accent-400" />
          </div>
          <div>
            <p className="text-slate-400 dark:text-slate-500 text-xs">Package</p>
            <p className="text-slate-800 dark:text-slate-200 font-semibold">{company.package} LPA</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <div className="w-8 h-8 bg-primary-500/10 rounded-lg flex items-center justify-center">
            <HiLocationMarker className="w-4 h-4 text-primary-400" />
          </div>
          <div>
            <p className="text-slate-400 dark:text-slate-500 text-xs">Location</p>
            <p className="text-slate-800 dark:text-slate-200 font-semibold">{company.location}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <div className="w-8 h-8 bg-yellow-500/10 rounded-lg flex items-center justify-center">
            <HiAcademicCap className="w-4 h-4 text-yellow-400" />
          </div>
          <div>
            <p className="text-slate-400 dark:text-slate-500 text-xs">Min CGPA</p>
            <p className="text-slate-800 dark:text-slate-200 font-semibold">{company.eligibilityCgpa}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center">
            <HiCalendar className="w-4 h-4 text-red-400" />
          </div>
          <div>
            <p className="text-slate-400 dark:text-slate-500 text-xs">Deadline</p>
            <p className="text-slate-800 dark:text-slate-200 font-semibold">{formatDate(company.lastDate)}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        {isAdmin ? (
          <>
            <button onClick={() => onEdit(company)} className="btn-secondary text-sm py-2 px-4 flex-1">
              Edit
            </button>
            <button onClick={() => onDelete(company._id)} className="btn-danger text-sm py-2 px-4 flex-1">
              Delete
            </button>
          </>
        ) : (
          <button
            onClick={() => onApply(company._id)}
            disabled={hasApplied || isExpired || !isEligible}
            className="btn-primary text-sm py-2 px-4 w-full"
          >
            {hasApplied
              ? '✓ Already Applied'
              : isExpired
              ? 'Deadline Passed'
              : !isEligible
              ? 'CGPA Not Eligible'
              : 'Apply Now'}
          </button>
        )}
      </div>
    </div>
  );
};

export default CompanyCard;
