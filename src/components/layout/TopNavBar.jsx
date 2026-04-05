import { Link } from 'react-router-dom';

export default function TopNavBar() {
  return (
    <header className="w-full top-0 sticky z-50 bg-[#f9f9f9] dark:bg-neutral-900 flex justify-between items-center px-8 py-4 max-w-full font-['Inter'] antialiased leading-relaxed">
      <div className="flex items-center gap-8">
        <span className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">The Sacred Library</span>
        <div className="hidden lg:flex items-center gap-6">
          <span className="text-[#005da8] dark:text-blue-400 font-semibold border-b-2 border-[#005da8] cursor-pointer active:opacity-80 transition-colors duration-300">Tigrinya</span>
          <span className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 cursor-pointer active:opacity-80 transition-colors duration-300">English</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative bg-[#f4f3f3] dark:bg-neutral-800 rounded-full px-4 py-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-on-surface-variant text-sm">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-sm w-48 p-0" placeholder="Search scriptures..." type="text"/>
        </div>
        <button className="p-2 hover:bg-[#f4f3f3] dark:hover:bg-neutral-800 rounded-full transition-colors duration-300">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>settings</span>
        </button>
        <button className="p-2 hover:bg-[#f4f3f3] dark:hover:bg-neutral-800 rounded-full transition-colors duration-300">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>account_circle</span>
        </button>
      </div>
    </header>
  );
}
