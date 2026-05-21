import { THEMES, THEME_MODES } from '../config/constants';

/**
 * Resolve which theme to apply based on current hour and user preference.
 *
 * Time slots (auto mode):
 *   06:00–11:00 → dawn
 *   11:00–17:00 → day
 *   17:00–21:00 → dusk
 *   21:00–06:00 → midnight
 *
 * Light lock: dawn / day only (time-based within light)
 * Dark lock: dusk / midnight only (time-based within dark)
 */
export function getHourSlot(date = new Date()) {
  const hour = date.getHours();

  if (hour >= 6 && hour < 11) return THEMES.DAWN;
  if (hour >= 11 && hour < 17) return THEMES.DAY;
  if (hour >= 17 && hour < 21) return THEMES.DUSK;
  return THEMES.MIDNIGHT;
}

function getLightTheme(date = new Date()) {
  const hour = date.getHours();
  return hour >= 11 ? THEMES.DAY : THEMES.DAWN;
}

function getDarkTheme(date = new Date()) {
  const hour = date.getHours();
  return hour >= 17 && hour < 21 ? THEMES.DUSK : THEMES.MIDNIGHT;
}

/**
 * @param {'auto'|'light'|'dark'} themeMode
 * @param {Date} [date]
 * @returns {'dawn'|'day'|'dusk'|'midnight'}
 */
export function resolveTheme(themeMode = THEME_MODES.AUTO, date = new Date()) {
  switch (themeMode) {
    case THEME_MODES.LIGHT:
      return getLightTheme(date);
    case THEME_MODES.DARK:
      return getDarkTheme(date);
    case THEME_MODES.AUTO:
    default:
      return getHourSlot(date);
  }
}

export function getThemeMeta(theme) {
  const meta = {
    [THEMES.DAWN]: { name: 'Dawn', emoji: '🌅', period: 'Morning' },
    [THEMES.DAY]: { name: 'Day', emoji: '☀️', period: 'Midday' },
    [THEMES.DUSK]: { name: 'Dusk', emoji: '🌆', period: 'Evening' },
    [THEMES.MIDNIGHT]: { name: 'Midnight', emoji: '🌙', period: 'Night' },
  };
  return meta[theme] || meta[THEMES.DAY];
}
