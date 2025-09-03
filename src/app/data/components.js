export const sampleComponents = [
  {
    id: "gradient-button",
    name: "Gradient Button",
    category: "buttons",
    description:
      "A beautiful gradient button with hover effects and smooth transitions.",
    tags: ["Interactive", "Gradient", "Hover Effects"],
    preview: `<button class="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">Click Me</button>`,
    code: `<button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
  Click Me
</button>`,
    dependencies: ["TailwindCSS"],
    responsive: true,
    accessibility: "WCAG compliant with proper focus states",
  },
  {
    id: "glass-card",
    name: "Glass Morphism Card",
    category: "cards",
    description:
      "Modern glass morphism effect card with backdrop blur and transparency.",
    tags: ["Glass Effect", "Modern", "Backdrop Blur"],
    preview: `<div class="p-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl max-w-sm">
      <h3 class="text-lg font-semibold mb-2 text-gray-800">Glass Card</h3>
      <p class="text-gray-600 text-sm">Beautiful glass morphism effect with backdrop blur.</p>
    </div>`,
    code: `<div className="p-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl">
  <h3 className="text-lg font-semibold mb-2 text-gray-800">Glass Card</h3>
  <p className="text-gray-600 text-sm">Beautiful glass morphism effect with backdrop blur.</p>
</div>`,
    dependencies: ["TailwindCSS"],
    responsive: true,
    accessibility: "Proper contrast ratios maintained",
  },
  {
    id: "modern-navbar",
    name: "Modern Navigation Bar",
    category: "navigation",
    description:
      "Responsive navigation bar with mobile menu and smooth animations.",
    tags: ["Responsive", "Mobile Menu", "Animations"],
    preview: `<nav class="bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-3 rounded-lg shadow-sm">
      <div class="flex justify-between items-center">
        <div class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-purple-600 rounded-lg"></div>
          <span class="font-semibold">Brand</span>
        </div>
        <div class="hidden md:flex space-x-6">
          <a href="#" class="text-gray-600 hover:text-purple-600">Home</a>
          <a href="#" class="text-gray-600 hover:text-purple-600">About</a>
          <a href="#" class="text-gray-600 hover:text-purple-600">Contact</a>
        </div>
        <button class="md:hidden p-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </nav>`,
    code: `<nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-3 rounded-lg shadow-sm">
  <div className="flex justify-between items-center">
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-purple-600 rounded-lg"></div>
      <span className="font-semibold">Brand</span>
    </div>
    <div className="hidden md:flex space-x-6">
      <a href="#" className="text-gray-600 hover:text-purple-600 transition-colors">Home</a>
      <a href="#" className="text-gray-600 hover:text-purple-600 transition-colors">About</a>
      <a href="#" className="text-gray-600 hover:text-purple-600 transition-colors">Contact</a>
    </div>
    <button className="md:hidden p-2">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  </div>
</nav>`,
    dependencies: ["TailwindCSS", "Heroicons"],
    responsive: true,
    accessibility: "Keyboard navigation and screen reader support",
  },
  {
    id: "contact-form",
    name: "Modern Contact Form",
    category: "forms",
    description:
      "Beautiful contact form with validation styles and modern input design.",
    tags: ["Form", "Validation", "Modern Design"],
    preview: `<form class="max-w-md space-y-4 p-6 bg-white rounded-xl shadow-lg">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
        <input type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent" placeholder="Enter your name">
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input type="email" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent" placeholder="Enter your email">
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Message</label>
        <textarea class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent h-24 resize-none" placeholder="Enter your message"></textarea>
      </div>
      <button type="submit" class="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">Send Message</button>
    </form>`,
    code: `<form className="max-w-md space-y-4 p-6 bg-white rounded-xl shadow-lg">
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
    <input 
      type="text" 
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all" 
      placeholder="Enter your name"
    />
  </div>
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
    <input 
      type="email" 
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all" 
      placeholder="Enter your email"
    />
  </div>
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
    <textarea 
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent h-24 resize-none transition-all" 
      placeholder="Enter your message"
    ></textarea>
  </div>
  <button 
    type="submit" 
    className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
  >
    Send Message
  </button>
</form>`,
    dependencies: ["TailwindCSS"],
    responsive: true,
    accessibility: "Form labels, focus states, and keyboard navigation",
  },
  {
    id: "feature-card",
    name: "Feature Card",
    category: "cards",
    description:
      "Clean feature card with icon, title, and description for showcasing features.",
    tags: ["Feature", "Icon", "Clean Design"],
    preview: `<div class="p-6 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow max-w-sm">
      <div class="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">Fast Performance</h3>
      <p class="text-gray-600 text-sm leading-relaxed">Experience lightning-fast load times and smooth interactions with our optimized components.</p>
    </div>`,
    code: `<div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  </div>
  <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Performance</h3>
  <p className="text-gray-600 text-sm leading-relaxed">
    Experience lightning-fast load times and smooth interactions with our optimized components.
  </p>
</div>`,
    dependencies: ["TailwindCSS", "Heroicons"],
    responsive: true,
    accessibility: "Semantic HTML structure and proper heading hierarchy",
  },
  {
    id: "pricing-card",
    name: "Pricing Card",
    category: "cards",
    description:
      "Modern pricing card with features list and call-to-action button.",
    tags: ["Pricing", "CTA", "Features List"],
    preview: `<div class="p-8 bg-white rounded-2xl shadow-xl border border-gray-100 max-w-sm relative">
      <div class="text-center">
        <h3 class="text-2xl font-bold text-gray-900 mb-2">Pro Plan</h3>
        <div class="mb-6">
          <span class="text-4xl font-bold text-purple-600">$29</span>
          <span class="text-gray-500">/month</span>
        </div>
        <ul class="space-y-3 mb-8 text-left">
          <li class="flex items-center text-sm text-gray-600">
            <svg class="w-4 h-4 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Unlimited components
          </li>
          <li class="flex items-center text-sm text-gray-600">
            <svg class="w-4 h-4 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Priority support
          </li>
          <li class="flex items-center text-sm text-gray-600">
            <svg class="w-4 h-4 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Commercial license
          </li>
        </ul>
        <button class="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors">
          Get Started
        </button>
      </div>
    </div>`,
    code: `<div className="p-8 bg-white rounded-2xl shadow-xl border border-gray-100 relative">
  <div className="text-center">
    <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro Plan</h3>
    <div className="mb-6">
      <span className="text-4xl font-bold text-purple-600">$29</span>
      <span className="text-gray-500">/month</span>
    </div>
    <ul className="space-y-3 mb-8 text-left">
      <li className="flex items-center text-sm text-gray-600">
        <svg className="w-4 h-4 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        Unlimited components
      </li>
      <li className="flex items-center text-sm text-gray-600">
        <svg className="w-4 h-4 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        Priority support
      </li>
      <li className="flex items-center text-sm text-gray-600">
        <svg className="w-4 h-4 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        Commercial license
      </li>
    </ul>
    <button className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors">
      Get Started
    </button>
  </div>
</div>`,
    dependencies: ["TailwindCSS", "Heroicons"],
    responsive: true,
    accessibility: "Semantic list structure and accessible button",
  },
];
