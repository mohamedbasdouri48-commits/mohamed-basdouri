import { Link } from 'react-router-dom';
import Button from './Button';

export default function EmptyState({ icon: Icon, title, description, actionLabel, actionTo }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {Icon && (
        <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-[var(--text-muted)]" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-h2 text-[var(--text)]">{title}</h3>
      {description && <p className="text-body mt-2 max-w-sm">{description}</p>}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="mt-6">
          <Button>{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
