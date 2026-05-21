import { Link, Outlet } from 'react-router-dom';
import { APP_NAME } from '../../../config/env';
import { ROUTES } from '../../../config/routes';
import ThemeModeToggle from '../../theme/ThemeModeToggle';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-layout__panel auth-layout__panel--brand">
        <Link to={ROUTES.HOME} className="auth-layout__logo">
          <span aria-hidden="true">⚡</span> {APP_NAME}
        </Link>
        <blockquote className="auth-layout__quote">
          <p>“The best way to learn to code is with someone who won’t let you quit.”</p>
        </blockquote>
        <div className="auth-layout__stats">
          <div>
            <strong>12k+</strong>
            <span>Active learners</span>
          </div>
          <div>
            <strong>89%</strong>
            <span>Streak retention</span>
          </div>
        </div>
      </div>
      <div className="auth-layout__panel auth-layout__panel--form">
        <div className="auth-layout__form-header">
          <ThemeModeToggle compact />
        </div>
        <div className="auth-layout__form-body">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
