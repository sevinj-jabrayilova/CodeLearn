import { THEME_MODES } from '../../../config/constants';
import { useTheme } from '../../../hooks/useTheme';
import './ThemeModeToggle.css';

const MODE_OPTIONS = [
  { value: THEME_MODES.AUTO, label: 'Auto', icon: '✨' },
  { value: THEME_MODES.LIGHT, label: 'Light', icon: '☀️' },
  { value: THEME_MODES.DARK, label: 'Dark', icon: '🌙' },
];

export default function ThemeModeToggle({ compact = false }) {
  const { themeMode, setThemeMode, themeMeta } = useTheme();

  return (
    <div className={`theme-toggle ${compact ? 'theme-toggle--compact' : ''}`}>
      {!compact && (
        <span className="theme-toggle__current">
          {themeMeta.emoji} {themeMeta.name}
        </span>
      )}
      <div className="theme-toggle__options" role="group" aria-label="Theme mode">
        {MODE_OPTIONS.map(({ value, label, icon }) => (
          <button
            key={value}
            type="button"
            className={`theme-toggle__btn ${themeMode === value ? 'theme-toggle__btn--active' : ''}`}
            onClick={() => setThemeMode(value)}
            aria-pressed={themeMode === value}
            title={label}
          >
            <span aria-hidden="true">{icon}</span>
            {!compact && <span className="theme-toggle__label">{label}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
