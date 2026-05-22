import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

export default function StatCard({ label, value, change, icon: Icon, className, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn('relative ui-card-glass ui-card-padded gradient-border overflow-hidden group', className)}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[var(--gradient-start)]/10 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="flex items-start justify-between gap-3 relative">
        <div className="min-w-0">
          <p className="text-overline !text-[var(--text-subtle)]">{label}</p>
          <p className="font-display text-2xl font-bold tracking-tight text-[var(--text)] mt-2">{value}</p>
          {change && (
            <p className={cn('text-caption mt-1.5 font-medium', change.startsWith('+') ? 'text-[var(--success)]' : '')}>
              {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className="w-11 h-11 rounded-[var(--radius-lg)] gradient-bg flex items-center justify-center shrink-0 shadow-md">
            <Icon className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
        )}
      </div>
    </motion.div>
  );
}
