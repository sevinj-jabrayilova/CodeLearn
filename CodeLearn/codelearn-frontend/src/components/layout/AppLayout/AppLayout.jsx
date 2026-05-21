import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../config/routes';
import { APP_NAME } from '../../../config/env';
import { useAuth } from '../../../hooks/useAuth';
import { useUser } from '../../../hooks/useUser';
import { formatGems } from '../../../utils/formatters';
import './AppLayout.css';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Home', icon: '🏠' },
  { to: ROUTES.PARTNER, label: 'Partner', icon: '👥' },
  { to: ROUTES.LEADERBOARD, label: 'Rank', icon: '🏆' },
  { to: ROUTES.PROFILE, label: 'Profile', icon: '👤' },
];

export default function AppLayout() {
  const { logout } = useAuth();
  const { stats } = useUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="container app-header__inner">
          <NavLink to={ROUTES.DASHBOARD} className="app-logo">
            ⚡ {APP_NAME}
          </NavLink>
          <div className="app-header__stats">
            <span className="app-stat app-stat--streak" title="Streak">
              <span className="animate-flame" aria-hidden="true">🔥</span>
              {stats.streak}
            </span>
            <span className="app-stat app-stat--gems" title="Gems">
              <span aria-hidden="true">💎</span>
              {formatGems(stats.gems)}
            </span>
          </div>
          <button type="button" className="app-logout" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>

      <main className="app-main container">
        <Outlet />
      </main>

      <nav className="bottom-nav" aria-label="Main navigation">
        {NAV_ITEMS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`
            }
          >
            <span className="bottom-nav__icon" aria-hidden="true">{icon}</span>
            <span className="bottom-nav__label">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
