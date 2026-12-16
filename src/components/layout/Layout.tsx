import { NavLink, Outlet } from 'react-router-dom';
import { Home, ListChecks, CalendarHeart } from 'lucide-react';
import { ROUTES } from '../../constants';

const links = [
  { to: ROUTES.home, label: 'Inicio', Icon: Home },
  { to: ROUTES.list, label: 'Mi lista', Icon: ListChecks },
  { to: ROUTES.tracker, label: 'Seguimiento', Icon: CalendarHeart },
];

export const Layout = () => (
  <div className="max-w-3xl mx-auto px-4 pb-12">
    <nav className="lace bg-pine text-cream flex flex-wrap justify-center gap-1 p-3 my-5 rounded">
      {links.map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} end className={({ isActive }) => `flex items-center gap-1 px-3 py-1 rounded-full ${isActive ? 'bg-cream text-cherry' : ''}`}>
          <Icon size={16} aria-hidden />{label}
        </NavLink>
      ))}
    </nav>
    <main className="space-y-6"><Outlet /></main>
  </div>
);
