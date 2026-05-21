import ThemeModeToggle from '../../../components/theme/ThemeModeToggle';
import './SettingsPage.css';

export default function SettingsPage() {
  return (
    <div className="settings-page animate-fade-in">
      <h1>Settings</h1>
      <section className="settings-section">
        <h2>Appearance</h2>
        <p className="text-secondary">Theme adapts to time of day, or lock to light/dark.</p>
        <ThemeModeToggle />
      </section>
    </div>
  );
}
