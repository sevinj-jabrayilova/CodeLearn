import './Spinner.css';

export default function Spinner({ size = 'md', label = 'Loading...' }) {
  return (
    <div className={`spinner spinner--${size}`} role="status" aria-label={label}>
      <span className="spinner__ring animate-spin" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
