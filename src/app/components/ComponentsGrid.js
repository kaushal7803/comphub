// app/components/ComponentsGrid.js
"use client";

import { useState, useEffect } from "react";
import ComponentCard from "./ComponentCard";
import ComponentModal from "./ComponentModal";
import CategoryFilter from "./CategoryFilter";
import Pagination from "./Pagination";
import LoadingSpinner, { CardSkeleton } from "./LoadingSpinner";
import { sampleComponents } from "../data/components";

const ITEMS_PER_PAGE = 6;

export default function ComponentsGrid() {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(false);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Filter components
  const filteredComponents =
    filter === "all"
      ? sampleComponents
      : sampleComponents.filter((component) => component.category === filter);

  // Calculate pagination
  const totalPages = Math.ceil(filteredComponents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentComponents = filteredComponents.slice(startIndex, endIndex);

  const openModal = (component) => {
    setSelectedComponent(component);
  };

  const closeModal = () => {
    setSelectedComponent(null);
  };

  const handleFilterChange = (categoryId) => {
    setFilterLoading(true);
    setFilter(categoryId);
    setCurrentPage(1); // Reset to first page when filter changes

    // Simulate filter loading
    setTimeout(() => {
      setFilterLoading(false);
    }, 500);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Smooth scroll to top of components grid
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <>
        <CategoryFilter onFilterChange={() => {}} activeFilter={filter} />
        <LoadingSpinner text="Loading amazing components..." />
      </>
    );
  }

  return (
    <>
      {/* Category Filter */}
      <CategoryFilter
        onFilterChange={handleFilterChange}
        activeFilter={filter}
      />

      {/* Filter Loading State */}
      {filterLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <>
          {/* Components Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
            {currentComponents.map((component, index) => (
              <div
                key={component.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ComponentCard
                  component={component}
                  onClick={() => openModal(component)}
                />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredComponents.length === 0 && (
            <div className="text-center py-20">
              <div className="text-gray-400 dark:text-gray-500 mb-6">
                <svg
                  className="w-20 h-20 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-500 dark:text-gray-400 mb-3">
                No components found
              </h3>
              <p className="text-gray-400 dark:text-gray-500 max-w-md mx-auto">
                We couldnt find any components in this category. Try selecting a
                different category or check back later for new components.
              </p>
              <button
                onClick={() => handleFilterChange("all")}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                View All Components
              </button>
            </div>
          )}

          {/* Pagination */}
          {filteredComponents.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              itemsPerPage={ITEMS_PER_PAGE}
              totalItems={filteredComponents.length}
            />
          )}
        </>
      )}

      {/* Component Modal */}
      {selectedComponent && (
        <ComponentModal component={selectedComponent} onClose={closeModal} />
      )}
    </>
  );
}
