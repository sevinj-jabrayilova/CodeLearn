import { NavLink, Outlet } from 'react-router-dom';
import { ROUTES } from '../../../config/routes';
import { APP_NAME } from '../../../config/env';
import './AdminLayout.css';

const ADMIN_NAV = [
  { to: ROUTES.ADMIN, label: 'Overview', end: true },
  { to: ROUTES.ADMIN_ROADMAPS, label: 'Roadmaps' },
  { to: ROUTES.ADMIN_USERS, label: 'Users' },
  { to: ROUTES.ADMIN_STATS, label: 'Statistics' },
];

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">⚡ {APP_NAME} Admin</div>
        <nav className="admin-nav">
          {ADMIN_NAV.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `admin-nav__link ${isActive ? 'admin-nav__link--active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
