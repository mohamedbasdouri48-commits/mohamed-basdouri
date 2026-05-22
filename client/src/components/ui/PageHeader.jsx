import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';

export default function PageHeader({ title, description, breadcrumbs, actions, badge, className }) {
  return (
    <header className={cn('mb-8', className)}>
      {breadcrumbs?.length > 0 && (
        <nav className="flex items-center gap-1 text-caption mb-3 flex-wrap" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, i) => (
            <span key={`${crumb.label}-${i}`} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-[var(--text-subtle)]" aria-hidden />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[var(--text)] transition-colors">{crumb.label}</Link>
              ) : (
                <span className="text-[var(--text-muted)]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-h1 text-[var(--text)]">{title}</h1>
            {badge}
          </div>
          {description && <p className="text-body mt-1.5 max-w-2xl">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </header>
  );
}
