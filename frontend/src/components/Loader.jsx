/**
 * Loader.jsx — Loading Spinner Component
 *
 * A reusable loading indicator with a pulsing animation.
 * Used throughout the app when data is being fetched.
 */

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="relative">
        {/* Outer spinning ring */}
        <div className="w-12 h-12 border-4 border-slate-300 dark:border-slate-600 border-t-primary-500 rounded-full animate-spin"></div>
        {/* Inner pulsing dot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default Loader;
