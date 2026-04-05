import { NavLink } from 'react-router-dom';

export default function MobileNav() {
  const navItems = [
    { name: 'Bible', icon: 'menu_book', path: '/scripture' },
    { name: 'Books', icon: 'auto_stories', path: '/books' },
    { name: 'Search', icon: 'search', path: '/search' },
    { name: 'Notes', icon: 'edit_note', path: '/notes' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#ffffff]/80 backdrop-blur-xl border-t-0 flex justify-around items-center z-[100] px-4 pb-2">
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            isActive
              ? "flex flex-col items-center gap-1 text-primary transition-colors"
              : "flex flex-col items-center gap-1 text-outline hover:text-on-surface-variant transition-colors"
          }
        >
          {({ isActive }) => (
            <>
              <span 
                className="material-symbols-outlined" 
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-tighter mt-0.5">{item.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
