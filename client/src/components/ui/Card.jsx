import { cn } from '../../lib/cn';

export function Card({ children, className, padding = true, ...props }) {
  return (
    <div className={cn('ui-card', padding && 'ui-card-padded', className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ title, description, action }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-[var(--border)]">
      <div>
        {title && <h2 className="text-h2">{title}</h2>}
        {description && <p className="text-caption mt-0.5">{description}</p>}
      </div>
      {action}
    </div>
  );
}
