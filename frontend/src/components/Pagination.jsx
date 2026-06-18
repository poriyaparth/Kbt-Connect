/**
 * Pagination.jsx — Pagination Controls Component
 *
 * Displays page navigation buttons (Previous, page numbers, Next).
 * Highlights the current page and disables navigation at boundaries.
 */

import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

/**
 * Pagination — Page navigation controls
 *
 * @param {Object} props
 * @param {number} props.currentPage - The current active page
 * @param {number} props.totalPages - Total number of pages
 * @param {Function} props.onPageChange - Called with the new page number
 */
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Don't render if there's only one page
  if (totalPages <= 1) return null;

  /**
   * getPageNumbers — Generate the array of page numbers to display
   * Shows at most 5 pages centered around the current page
   */
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    // Adjust start if we're near the end
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:bg-slate-700 hover:text-slate-900 dark:text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
      >
        <HiChevronLeft className="w-5 h-5" />
      </button>

      {/* Page numbers */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
            page === currentPage
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
              : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:bg-slate-700 hover:text-slate-900 dark:text-slate-100'
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:bg-slate-700 hover:text-slate-900 dark:text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
      >
        <HiChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Pagination;
