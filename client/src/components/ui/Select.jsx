import { cn } from '../../lib/cn';

export default function Select({ label, value, onChange, children, className, id }) {
  const selectId = id || label?.toLowerCase().replace(/\s/g, '-');
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-[var(--text-secondary)]">
          {label}
        </label>
      )}
      <select
        id={selectId}
        value={value}
        onChange={onChange}
        className="w-full h-9 px-3 text-sm rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] capitalize focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-muted)] cursor-pointer"
      >
        {children}
      </select>
    </div>
  );
}
