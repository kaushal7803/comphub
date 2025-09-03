// app/components/CategoryFilter.js
"use client";

import { useState } from "react";
import { ChevronDownIcon, FunnelIcon } from "@heroicons/react/24/outline";

export default function CategoryFilter({
  onFilterChange,
  activeFilter = "all",
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    { id: "all", name: "All Components", count: 6 },
    { id: "buttons", name: "Buttons", count: 1 },
    { id: "cards", name: "Cards", count: 3 },
    { id: "navigation", name: "Navigation", count: 1 },
    { id: "forms", name: "Forms", count: 1 },
  ];

  const handleFilterClick = (categoryId) => {
    if (onFilterChange) {
      onFilterChange(categoryId);
    }
    setIsDropdownOpen(false);
  };

  const activeCategory = categories.find((cat) => cat.id === activeFilter);

  return (
    <div className="mb-8">
      {/* Mobile Dropdown */}
      <div className="md:hidden relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between px-4 py-3 glass-effect rounded-lg font-medium text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-200"
        >
          <div className="flex items-center space-x-3">
            <FunnelIcon className="w-5 h-5 text-purple-600" />
            <span>{activeCategory?.name}</span>
            <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full">
              {activeCategory?.count}
            </span>
          </div>
          <ChevronDownIcon
            className={`w-5 h-5 transition-transform duration-200 ${
              isDropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-10 overflow-hidden">
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => handleFilterClick(category.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left transition-all duration-200 ${
                  activeFilter === category.id
                    ? "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400"
                    : "hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                } ${
                  index !== categories.length - 1
                    ? "border-b border-gray-100 dark:border-gray-700"
                    : ""
                }`}
              >
                <span className="font-medium">{category.name}</span>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    activeFilter === category.id
                      ? "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300"
                      : "bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Tabs */}
      <div className="hidden md:flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleFilterClick(category.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
              activeFilter === category.id
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105"
                : "glass-effect hover:bg-white/20 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:scale-105 hover:shadow-lg"
            }`}
          >
            <span>{category.name}</span>
            <span
              className={`text-xs px-2 py-1 rounded-full transition-colors ${
                activeFilter === category.id
                  ? "bg-white/20 text-white"
                  : "bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300"
              }`}
            >
              {category.count}
            </span>
          </button>
        ))}
      </div>

      {/* Click outside to close dropdown */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-0 md:hidden"
          onClick={() => setIsDropdownOpen(false)}
        ></div>
      )}
    </div>
  );
}
