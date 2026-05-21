import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { isAdmin } from '../../../router/routeGuards';
import { ROUTES } from '../../../config/routes';
import ProtectedRoute from '../ProtectedRoute';
import Spinner from '../../ui/Spinner';
import '../ProtectedRoute/ProtectedRoute.css';

export default function AdminRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="protected-route-loading">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <ProtectedRoute requireOnboarding={false}>
      {isAdmin(user) ? children : <Navigate to={ROUTES.DASHBOARD} replace />}
    </ProtectedRoute>
  );
}
