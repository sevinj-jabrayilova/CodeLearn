import { useAuth } from '../../../hooks/useAuth';
import { useUser } from '../../../hooks/useUser';
import { getGreeting } from '../../../utils/formatters';
import { useTheme } from '../../../hooks/useTheme';
import './DashboardPage.css';

export default function DashboardPage() {
  const { user } = useAuth();
  const { stats } = useUser();
  const { themeMeta } = useTheme();
  const name = user?.username || user?.name || 'Learner';

  return (
    <div className="dashboard animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>{getGreeting(name)}</h1>
          <p className="dashboard-header__meta">
            {themeMeta.emoji} {themeMeta.name} · {themeMeta.period}
          </p>
        </div>
        <div className="dashboard-streak">
          <span className="dashboard-streak__flame animate-flame" aria-hidden="true">🔥</span>
          <span className="dashboard-streak__count">{stats.streak}</span>
          <span className="dashboard-streak__label">day streak</span>
        </div>
      </header>

      <section className="dashboard-card dashboard-card--task">
        <h2>Today&apos;s task</h2>
        <p className="text-secondary">Your daily coding challenge will appear here.</p>
        <button type="button" className="dashboard-start-btn" disabled>
          Start — coming soon
        </button>
      </section>

      <section className="dashboard-card">
        <h2>Weekly progress</h2>
        <div className="dashboard-week" role="list" aria-label="Weekly progress">
          {stats.weeklyProgress.map((done, i) => (
            <span
              key={i}
              role="listitem"
              className={`dashboard-day ${done ? 'dashboard-day--done' : ''}`}
              aria-label={`Day ${i + 1}${done ? ', completed' : ', not completed'}`}
            >
              {done ? '✅' : '⬜'}
            </span>
          ))}
        </div>
      </section>

      <p className="dashboard-scaffold-note text-muted">
        Scaffold ready — connect your ASP.NET API to populate live data.
      </p>
    </div>
  );
}
