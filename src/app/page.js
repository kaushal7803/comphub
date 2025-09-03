import Hero from "./components/Hero";
import Features from "./components/Features";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 transition-colors duration-500">
      <Hero />
      <Features />
    </div>
  );
}
