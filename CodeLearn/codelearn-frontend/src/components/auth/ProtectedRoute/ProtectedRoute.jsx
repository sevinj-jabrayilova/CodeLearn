import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { ROUTES } from '../../../config/routes';
import Spinner from '../../ui/Spinner';
import './ProtectedRoute.css';

export default function ProtectedRoute({ children, requireOnboarding = true }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="protected-route-loading">
        <Spinner size="lg" label="Checking session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (requireOnboarding && user && user.onboardingComplete === false) {
    return <Navigate to={ROUTES.ONBOARDING_LANGUAGE} replace />;
  }

  return children;
}
