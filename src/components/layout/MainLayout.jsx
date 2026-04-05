import { Outlet } from 'react-router-dom';
import SideNavBar from './SideNavBar';
import MobileNav from './MobileNav';

export default function MainLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-background font-body selection:bg-primary-fixed">
      <SideNavBar />
      <Outlet />
      <MobileNav />
    </div>
  );
}
