// app/components/LoadingSpinner.js
export default function LoadingSpinner({ text = "Loading components..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Modern line loading animation */}
      <div className="relative w-64 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-6">
        <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full animate-loading-line"></div>
      </div>

      {/* Loading text */}
      <p className="text-gray-600 dark:text-gray-300 font-medium animate-pulse">
        {text}
      </p>

      {/* Floating dots animation */}
      <div className="flex space-x-2 mt-4">
        <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
        <div
          className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
          style={{ animationDelay: "0.1s" }}
        ></div>
        <div
          className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
          style={{ animationDelay: "0.2s" }}
        ></div>
      </div>
    </div>
  );
}

// Card skeleton loading component
export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden animate-pulse">
      {/* Preview skeleton */}
      <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>

      {/* Content skeleton */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
        </div>
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
          </div>
          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-5"></div>
        </div>
      </div>
    </div>
  );
}

// Page loading overlay
export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-gray-200 dark:border-gray-700 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-purple-600 border-r-blue-600 rounded-full animate-spin"></div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          ComponentHub
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Loading your components...
        </p>
      </div>
    </div>
  );
}
