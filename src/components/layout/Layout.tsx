import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { PixelArt } from '../ui/PixelArt';
import { ROUTES } from '../../constants';

const links = [
  { to: ROUTES.home, label: 'Inicio', icon: 'home' },
  { to: ROUTES.list, label: 'Mi lista', icon: 'list' },
  { to: ROUTES.calendar, label: 'Calendario', icon: 'calendar' },
  { to: ROUTES.collection, label: 'Colección', icon: 'cards' },
  { to: ROUTES.stories, label: 'Mis Navidades', short: 'Diarios', icon: 'book' },
] as const;

export const Layout = () => {
  const { pathname } = useLocation();
  return (
  <div className="shell">
    <nav data-bottom-nav className="nav lace bg-pine text-cream flex justify-center gap-1 p-2 sm:p-3 my-5 rounded font-pixel">
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} end={link.to === ROUTES.home} className={({ isActive }) => `flex flex-col sm:flex-row items-center text-center gap-1 px-2 sm:px-3 py-1 rounded-2xl text-[11px] sm:text-base ${isActive ? 'bg-cream text-cherry' : ''}`}>
          <span className="bg-cream rounded p-0.5"><PixelArt name={link.icon} size={20} /></span>
          {'short' in link ? <><span className="sm:hidden">{link.short}</span><span className="hidden sm:inline">{link.label}</span></> : link.label}
        </NavLink>
      ))}
    </nav>
    <main key={pathname} className="page space-y-6"><Outlet /></main>
  </div>
);
};
