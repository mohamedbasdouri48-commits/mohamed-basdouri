import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import { staggerItem } from '../../lib/motion';

export default function TypingIndicator() {
  return (
    <motion.div variants={staggerItem} initial="initial" animate="animate" className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-[var(--primary-muted)] border border-blue-200 dark:border-blue-900 flex items-center justify-center shrink-0">
        <Bot className="w-4 h-4 text-[var(--primary)]" strokeWidth={1.75} />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-caption font-medium">NexusAI</span>
        <div className="flex gap-1 items-center px-4 py-3 rounded-[var(--radius-lg)] rounded-bl-sm bg-[var(--surface)] border border-[var(--border)]">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] animate-bounce"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
