import AppProviders from './context/AppProviders';
import AppRouter from './router/AppRouter';
import ThemeFab from './components/theme/ThemeFab';
import './App.css';

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
      <ThemeFab />
    </AppProviders>
  );
}
