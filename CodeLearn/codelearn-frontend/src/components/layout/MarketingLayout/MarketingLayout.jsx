import { useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { APP_NAME } from '../../../config/env';
import { ROUTES } from '../../../config/routes';
import { useScrollPosition } from '../../../hooks/useScrollPosition';
import { Zap, Sun, Moon, MessageSquare, Users, Code2 } from 'lucide-react';
import { ThemeContext } from '../../../context/ThemeContext';
import { THEME_MODES } from '../../../config/constants';
import Button from '../../ui/Button';
import ShiftingDropdown from '../../ui/ShiftingDropdown/ShiftingDropdown';
import './MarketingLayout.css';

export default function MarketingLayout() {
  const scrolled = useScrollPosition(20);
  const { themeMode, setThemeMode, isDark } = useContext(ThemeContext);

  const toggleTheme = () => {
    setThemeMode(isDark ? THEME_MODES.LIGHT : THEME_MODES.DARK);
  };

  return (
    <div className="marketing-layout">
      <header
        className={`marketing-header ${scrolled ? 'marketing-header--scrolled' : ''}`}
      >
        <div className="container">
          <div className="marketing-header__shell">
            <Link to={ROUTES.HOME} className="marketing-logo">
              <Zap size={22} className="marketing-logo__icon" fill="currentColor" />
              <span className="marketing-logo__text">CodeLearn</span>
            </Link>

            <nav className="marketing-nav" aria-label="Main">
              <ShiftingDropdown />
            </nav>

            <div className="marketing-header__actions">
              <Link to={ROUTES.LOGIN} className="marketing-header__login">
                Log in
              </Link>
              <Link to={ROUTES.REGISTER}>
                <button className="marketing-btn-gradient">Get started →</button>
              </Link>
            </div>

            <button className="hamburger" aria-label="Menu">
              <div className="hamburger__line"></div>
              <div className="hamburger__line"></div>
              <div className="hamburger__line"></div>
            </button>
          </div>
        </div>
      </header>

      <main className="marketing-main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__col">
            <div className="footer__logo">
              <Zap size={24} fill="currentColor" className="text-orange" />
              <span>CodeLearn</span>
            </div>
            <p className="footer__tagline">Learn together, grow together.</p>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Product</h4>
            <ul className="footer__links">
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How it works</a></li>
              <li><a href="/languages">Languages</a></li>
              <li><a href="/pricing">Pricing</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Company</h4>
            <ul className="footer__links">
              <li><a href="/about">About</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/contact">Contact us</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Connect</h4>
            <div className="footer__socials">
              <a href="mailto:codelearn@example.com" className="footer__social-link"><MessageSquare size={20} /></a>
              <a href="#" className="footer__social-link"><Users size={20} /></a>
              <a href="#" className="footer__social-link"><Code2 size={20} /></a>
            </div>
            <p className="footer__contact">codelearn@example.com</p>
          </div>
        </div>
        <div className="container footer__bottom">
          <p>© 2026 CodeLearn. All rights reserved.</p>
        </div>
      </footer>

      <button
        className="theme-toggle-pill"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
}
