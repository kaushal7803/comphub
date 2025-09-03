// app/components/ComponentCard.js
import { ChevronRightIcon } from "@heroicons/react/24/outline";

export default function ComponentCard({ component, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover-lift cursor-pointer border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
    >
      {/* Component Preview */}
      <div className="h-48 bg-gradient-to-br from-slate-100 to-blue-100 dark:from-gray-700 dark:to-blue-800 p-6 flex items-center justify-center overflow-hidden relative">
        <div
          dangerouslySetInnerHTML={{ __html: component.preview }}
          className="transform group-hover:scale-105 transition-transform duration-300 max-w-full max-h-full flex items-center justify-center"
          style={{
            transform: "scale(0.8)",
            transformOrigin: "center",
            width: "fit-content",
            height: "fit-content",
          }}
        />
        {/* Overlay to prevent interaction */}
        <div className="absolute inset-0 bg-transparent pointer-events-none"></div>
      </div>

      {/* Component Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {component.name}
          </h3>
          <span className="px-2 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full">
            {component.category}
          </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {component.description}
        </p>

        <div className="flex justify-between items-center">
          <div className="flex flex-wrap gap-1">
            {component.tags?.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
              >
                {tag}
              </span>
            ))}
            {component.tags && component.tags.length > 2 && (
              <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                +{component.tags.length - 2}
              </span>
            )}
          </div>

          <ChevronRightIcon className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all duration-200" />
        </div>
      </div>
    </div>
  );
}
