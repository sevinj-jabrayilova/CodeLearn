import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS, THEME_MODES } from '../config/constants';
import { resolveTheme, getThemeMeta } from '../utils/themeResolver';

export const ThemeContext = createContext(null);

const THEME_CHECK_INTERVAL_MS = 60_000;
const TRANSITION_DURATION_MS = 600;

function readStoredThemeMode() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME_MODE);
    if (Object.values(THEME_MODES).includes(stored)) {
      return stored;
    }
  } catch {
    // ignore
  }
  return THEME_MODES.AUTO;
}

function applyThemeToDocument(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = getThemeMeta(theme);
  const themeColorMap = {
    dawn: '#e8f4fd',
    day: '#ffffff',
    dusk: '#1a0a2e',
    midnight: '#0d0b1a',
  };
  const metaTag = document.querySelector('meta[name="theme-color"]');
  if (metaTag) {
    metaTag.setAttribute('content', themeColorMap[theme] || themeColorMap.day);
  }
  return meta;
}

function enableThemeTransition() {
  document.documentElement.classList.add('theme-transitioning');
  window.setTimeout(() => {
    document.documentElement.classList.remove('theme-transitioning');
  }, TRANSITION_DURATION_MS);
}

export function ThemeProvider({ children }) {
  const [themeMode, setThemeModeState] = useState(readStoredThemeMode);
  const [currentTheme, setCurrentTheme] = useState(() => resolveTheme(readStoredThemeMode()));

  const setThemeMode = useCallback((mode) => {
    if (!Object.values(THEME_MODES).includes(mode)) return;

    enableThemeTransition();
    setThemeModeState(mode);

    try {
      localStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
    } catch {
      // ignore
    }

    const resolved = resolveTheme(mode);
    setCurrentTheme(resolved);
    applyThemeToDocument(resolved);
  }, []);

  useEffect(() => {
    const resolved = resolveTheme(themeMode);
    setCurrentTheme(resolved);
    applyThemeToDocument(resolved);
    document.documentElement.classList.add('theme-ready');

    const interval = setInterval(() => {
      const next = resolveTheme(themeMode);
      setCurrentTheme((prev) => {
        if (prev !== next) {
          enableThemeTransition();
          applyThemeToDocument(next);
          return next;
        }
        return prev;
      });
    }, THEME_CHECK_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [themeMode]);

  const themeMeta = useMemo(() => getThemeMeta(currentTheme), [currentTheme]);

  const value = useMemo(
    () => ({
      currentTheme,
      themeMode,
      themeMeta,
      setThemeMode,
      isDark: currentTheme === 'dusk' || currentTheme === 'midnight',
    }),
    [currentTheme, themeMode, themeMeta, setThemeMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
