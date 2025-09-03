import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="animate-float absolute top-20 left-10 w-20 h-20 bg-purple-400/20 rounded-full blur-xl"></div>
        <div
          className="animate-float absolute top-40 right-20 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="animate-float absolute bottom-40 left-1/4 w-24 h-24 bg-pink-400/20 rounded-full blur-xl"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="text-center z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
          Beautiful UI
          <span className="gradient-text block">Components</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Discover, preview, and copy modern React components. Build stunning
          interfaces with our curated collection of premium UI elements.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/browse"
            className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
          >
            <span>Browse Components</span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
          <Link
            href="/docs"
            className="px-8 py-4 glass-effect text-gray-700 dark:text-gray-300 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300"
          >
            View Documentation
          </Link>
        </div>
      </div>
    </section>
  );
}
