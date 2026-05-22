import { cn } from '../../lib/cn';

const styles = {
  default: 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border)]',
  primary: 'bg-[var(--primary-muted)] text-[var(--primary)] border-blue-200 dark:border-blue-900',
  success: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-400 dark:border-green-900',
  warning: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400',
};

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-[var(--radius-sm)] text-xs font-medium border',
      styles[variant], className
    )}>
      {children}
    </span>
  );
}
