import { Link } from 'react-router-dom';
import { ROUTES } from '../../../config/routes';
import Button from '../../../components/ui/Button';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <span className="not-found__code">404</span>
      <h1>Page not found</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link to={ROUTES.HOME}>
        <Button>Go home</Button>
      </Link>
    </div>
  );
}
