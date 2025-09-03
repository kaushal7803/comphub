import ComponentsGrid from "../components/ComponentsGrid";
import CategoryFilter from "../components/CategoryFilter";

export const metadata = {
  title: "Browse Components - ComponentHub",
  description: "Browse our collection of modern React components",
};

export default function BrowsePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text">
            Browse Components
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Discover and copy beautiful UI components
          </p>
        </div>

        {/* Category Filter */}
        {/* <CategoryFilter /> */}

        {/* Components Grid */}
        <ComponentsGrid />
      </div>
    </div>
  );
}
