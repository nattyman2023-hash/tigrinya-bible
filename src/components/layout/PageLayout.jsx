import TopNavBar from './TopNavBar';

export default function PageLayout({ children, rightSidebar }) {
  return (
    <>
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto relative w-full">
        <TopNavBar />
        {children}
        <footer className="w-full py-12 border-t-0 bg-[#f9f9f9] dark:bg-neutral-950 flex flex-col items-center justify-center gap-6 px-4 shrink-0 mt-auto">
            <div className="flex gap-8">
                <a className="text-xs uppercase tracking-widest font-medium text-neutral-400 dark:text-neutral-600 hover:text-[#005da8] dark:hover:text-blue-300 transition-colors" href="#">About</a>
                <a className="text-xs uppercase tracking-widest font-medium text-neutral-400 dark:text-neutral-600 hover:text-[#005da8] dark:hover:text-blue-300 transition-colors" href="#">Privacy</a>
                <a className="text-xs uppercase tracking-widest font-medium text-neutral-400 dark:text-neutral-600 hover:text-[#005da8] dark:hover:text-blue-300 transition-colors" href="#">Terms</a>
                <a className="text-xs uppercase tracking-widest font-medium text-neutral-400 dark:text-neutral-600 hover:text-[#005da8] dark:hover:text-blue-300 transition-colors" href="#">Support</a>
            </div>
            <p className="text-xs text-neutral-400 opacity-60">© The Sacred Library. Digital Sanctuary for the Word.</p>
        </footer>
      </main>
      {rightSidebar && rightSidebar}
    </>
  );
}
