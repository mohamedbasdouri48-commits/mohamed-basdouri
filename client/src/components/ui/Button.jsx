import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

const variants = {
  primary: 'gradient-bg text-white border-0 shadow-md hover:shadow-lg hover:shadow-[var(--glow)] hover:brightness-110',
  secondary: 'bg-[var(--surface-solid)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] shadow-sm',
  ghost: 'text-[var(--text-secondary)] hover:bg-[var(--primary-muted)] hover:text-[var(--primary)] border border-transparent',
  danger: 'bg-red-500/10 text-red-600 border border-red-200 hover:bg-red-500/15 dark:text-red-400 dark:border-red-900',
};

const sizes = {
  sm: 'h-8 px-3.5 text-xs gap-1.5 rounded-[var(--radius)]',
  md: 'h-10 px-5 text-sm gap-2 rounded-[var(--radius)]',
  lg: 'h-11 px-6 text-sm gap-2 rounded-[var(--radius-lg)] font-semibold',
};

export default function Button({
  children, variant = 'primary', size = 'md', className, disabled, type = 'button', ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-[var(--transition)] cursor-pointer',
        'disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none',
        variants[variant], sizes[size], className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
