import { NavLink, Link } from 'react-router-dom';

export default function SideNavBar() {
  const navItems = [
    { name: 'Scripture', icon: 'menu_book', path: '/scripture' },
    { name: 'Books', icon: 'auto_stories', path: '/books' },
    { name: 'Search', icon: 'search', path: '/search' },
    { name: 'Notes', icon: 'edit_note', path: '/notes' },
    { name: 'History', icon: 'history', path: '/history' },
  ];

  return (
    <aside className="hidden md:flex flex-col h-screen sticky left-0 w-64 bg-[#f9f9f9] dark:bg-neutral-900 font-['Inter'] text-sm tracking-wide py-6 z-40 border-r border-outline-variant/10 shrink-0">
      <div className="px-6 mb-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-sm">auto_stories</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-neutral-800 dark:text-neutral-100 leading-tight">The Word</h1>
            <p className="text-[10px] uppercase tracking-tighter text-on-surface-variant opacity-60">Editorial Sanctuary</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-4 px-6 py-3 text-[#005da8] dark:text-blue-400 bg-[#f4f3f3] dark:bg-neutral-800 font-bold border-r-4 border-[#005da8] transition-all ease-in-out duration-200"
                : "flex items-center gap-4 px-6 py-3 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all ease-in-out duration-200"
            }
          >
            <span 
              className="material-symbols-outlined" 
              style={{fontVariationSettings: "'FILL' 0"}}
            >
              {item.icon}
            </span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-6 pt-6 border-t border-surface-container-low">
        <button className="w-full bg-primary-container text-white py-3 rounded-lg font-medium text-xs uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            Start Reading
        </button>
      </div>
    </aside>
  );
}
