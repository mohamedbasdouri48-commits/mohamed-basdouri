import { cn } from '../../lib/cn';

export default function Avatar({ src, name, size = 'md', className }) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-11 h-11 text-base',
    xl: 'w-16 h-16 text-lg',
  };
  const initials = name?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() || '?';

  if (src) {
    return (
      <img
        src={src}
        alt={name || ''}
        className={cn(sizes[size], 'rounded-full object-cover border border-[var(--border)]', className)}
      />
    );
  }

  return (
    <div
      className={cn(
        sizes[size],
        'rounded-full bg-[var(--bg-subtle)] border border-[var(--border)]',
        'flex items-center justify-center font-medium text-[var(--text-muted)]',
        className
      )}
    >
      {initials}
    </div>
  );
}
