import { useCallback, useEffect, useRef, useState } from 'react';
import { THEME_MODES } from '../../../config/constants';
import { useTheme } from '../../../hooks/useTheme';
import './ThemeFab.css';

const MODE_CYCLE = [THEME_MODES.AUTO, THEME_MODES.LIGHT, THEME_MODES.DARK];

const MODE_LABELS = {
  [THEME_MODES.AUTO]: 'Auto (time of day)',
  [THEME_MODES.LIGHT]: 'Light mode',
  [THEME_MODES.DARK]: 'Dark mode',
};

export default function ThemeFab() {
  const { themeMode, setThemeMode, isDark, themeMeta } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const fabRef = useRef(null);

  const sunActive =
    themeMode === THEME_MODES.LIGHT || (themeMode === THEME_MODES.AUTO && !isDark);
  const moonActive =
    themeMode === THEME_MODES.DARK || (themeMode === THEME_MODES.AUTO && isDark);
  const autoActive = themeMode === THEME_MODES.AUTO;

  const cycleMode = useCallback(() => {
    const idx = MODE_CYCLE.indexOf(themeMode);
    setThemeMode(MODE_CYCLE[(idx + 1) % MODE_CYCLE.length]);
  }, [themeMode, setThemeMode]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      if (fabRef.current && !fabRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  return (
    <div ref={fabRef} className="theme-fab">
      {menuOpen && (
        <div className="theme-fab__menu" role="menu" aria-label="Theme options">
          {MODE_CYCLE.map((mode) => (
            <button
              key={mode}
              type="button"
              role="menuitemradio"
              aria-checked={themeMode === mode}
              className={`theme-fab__menu-item ${themeMode === mode ? 'theme-fab__menu-item--active' : ''}`}
              onClick={() => {
                setThemeMode(mode);
                setMenuOpen(false);
              }}
            >
              <span className="theme-fab__menu-icon" aria-hidden="true">
                {mode === THEME_MODES.AUTO && '✨'}
                {mode === THEME_MODES.LIGHT && '☀️'}
                {mode === THEME_MODES.DARK && '🌙'}
              </span>
              {MODE_LABELS[mode]}
            </button>
          ))}
          <p className="theme-fab__menu-hint">
            {themeMeta.emoji} {themeMeta.name} · {themeMeta.period}
          </p>
        </div>
      )}

      <button
        type="button"
        className="theme-fab__pill"
        onClick={() => setMenuOpen((o) => !o)}
        onDoubleClick={(e) => {
          e.preventDefault();
          cycleMode();
          setMenuOpen(false);
        }}
        aria-label={`Theme: ${MODE_LABELS[themeMode]}. Click for options, double-click to cycle.`}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        title={MODE_LABELS[themeMode]}
      >
        <span
          className={`theme-fab__pill-icon ${sunActive ? 'theme-fab__pill-icon--active' : ''}`}
          aria-hidden="true"
        >
          ☀️
        </span>
        <span
          className={`theme-fab__pill-auto ${autoActive ? 'theme-fab__pill-auto--active' : ''}`}
          aria-hidden="true"
        >
          ✨
        </span>
        <span
          className={`theme-fab__pill-icon ${moonActive ? 'theme-fab__pill-icon--active' : ''}`}
          aria-hidden="true"
        >
          🌙
        </span>
      </button>
    </div>
  );
}
