import { Link } from 'react-router-dom';
import Button from '../Button';
import { ROUTES } from '../../../config/routes';
import './PlaceholderPage.css';

export default function PlaceholderPage({ title, description, emoji = '🚧' }) {
  return (
    <div className="placeholder-page animate-fade-in">
      <span className="placeholder-page__emoji" aria-hidden="true">{emoji}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      <Link to={ROUTES.DASHBOARD}>
        <Button variant="secondary">Back to dashboard</Button>
      </Link>
    </div>
  );
}
