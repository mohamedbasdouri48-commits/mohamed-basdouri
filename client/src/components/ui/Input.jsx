import { cn } from '../../lib/cn';

export default function Input({ label, error, hint, className, id, ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s/g, '-');
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-[var(--text-secondary)]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          'w-full h-9 px-3 text-sm rounded-[var(--radius)]',
          'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]',
          'placeholder:text-[var(--text-subtle)]',
          'transition-colors duration-[var(--transition)]',
          'hover:border-[var(--text-subtle)]',
          'focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-muted)]',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-100',
          className
        )}
        {...props}
      />
      {hint && !error && <p className="text-caption">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
