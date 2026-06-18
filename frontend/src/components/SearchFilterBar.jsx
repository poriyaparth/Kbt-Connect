/**
 * SearchFilterBar.jsx — Search and Filter Controls Component
 *
 * A flexible search and filter bar used on Companies and Students pages.
 * Supports a search input and optional filter dropdowns/inputs.
 */

import { HiSearch, HiFilter, HiX } from 'react-icons/hi';

/**
 * SearchFilterBar — Search and filter UI
 *
 * @param {Object} props
 * @param {string} props.searchValue - Current search text
 * @param {Function} props.onSearchChange - Called when search text changes
 * @param {string} props.searchPlaceholder - Placeholder text for search input
 * @param {Array} props.filters - Array of filter configs: { label, value, onChange, options }
 * @param {Function} props.onClear - Called to reset all filters
 */
const SearchFilterBar = ({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters = [],
  onClear,
}) => {
  // Check if any filters are active
  const hasActiveFilters = searchValue || filters.some((f) => f.value);

  return (
    <div className="glass-card p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 dark:text-slate-400" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="input-field pl-10"
          />
        </div>

        {/* Filter Dropdowns */}
        {filters.map((filter, index) => (
          <div key={index} className="min-w-[150px]">
            {filter.type === 'select' ? (
              <select
                value={filter.value}
                onChange={(e) => filter.onChange(e.target.value)}
                className="input-field appearance-none cursor-pointer"
              >
                <option value="">{filter.label}</option>
                {filter.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={filter.type || 'text'}
                value={filter.value}
                onChange={(e) => filter.onChange(e.target.value)}
                placeholder={filter.label}
                className="input-field"
              />
            )}
          </div>
        ))}

        {/* Clear Button */}
        {hasActiveFilters && onClear && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 hover:text-red-400 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl hover:border-red-500/30 transition-all duration-200"
          >
            <HiX className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchFilterBar;
