import { cn } from '../../lib/cn';

export default function Spinner({ size = 'md', className }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };
  return (
    <div
      className={cn(
        'rounded-full border-2 border-[var(--border)] border-t-[var(--primary)] animate-spin',
        sizes[size], className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}
