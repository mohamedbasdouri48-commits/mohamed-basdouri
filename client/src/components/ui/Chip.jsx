import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';
import { scaleTap } from '../../lib/motion';

export default function Chip({ children, active, onClick, className }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      {...scaleTap}
      className={cn(
        'inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
        active
          ? 'bg-[var(--primary)] text-white border-transparent'
          : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--text-subtle)]',
        className
      )}
    >
      {children}
    </motion.button>
  );
}
