import { ArrowUp, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Textarea from '../ui/Textarea';
import Button from '../ui/Button';
import { cn } from '../../lib/cn';
import { scaleTap } from '../../lib/motion';

export default function ChatComposer({
  value,
  onChange,
  onSend,
  loading,
  error,
  placeholder = 'Ask anything...',
  compact = false,
}) {
  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className={cn(
      'shrink-0 border-t border-[var(--border)] bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/95 to-transparent',
      compact ? 'p-3' : 'p-5 pb-6 safe-area-pb'
    )}>
      {error && (
        <p className="text-xs text-red-600 dark:text-red-400 text-center mb-2.5 max-w-3xl mx-auto font-medium">{error}</p>
      )}
      <div className={cn('flex items-end gap-2.5 mx-auto', compact ? 'max-w-full' : 'max-w-3xl')}>
        <div
          className={cn(
            'flex-1 flex items-end gap-2 p-2 pl-4 rounded-[var(--radius-xl)] border glass-strong shadow-lg shadow-[var(--glow)]/5',
            'border-[var(--border-strong)] focus-within:border-[var(--primary)] focus-within:ring-4 focus-within:ring-[var(--primary-muted)] transition-all duration-300'
          )}
        >
          <Textarea
            value={value}
            onChange={onChange}
            onKeyDown={handleKey}
            placeholder={placeholder}
            disabled={loading}
            className="border-0 bg-transparent focus:ring-0 flex-1 min-h-[40px] max-h-[160px] !p-0 pr-2 !pb-1"
            maxRows={6}
          />
          <motion.div {...scaleTap}>
            <Button
              size="sm"
              onClick={onSend}
              disabled={loading || !value?.trim()}
              className="shrink-0 rounded-[var(--radius-lg)] h-9 w-9 p-0 flex items-center justify-center gradient-bg shadow-sm"
              aria-label="Send message"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <ArrowUp className="w-4.5 h-4.5 text-white" />}
            </Button>
          </motion.div>
        </div>
      </div>
      {!compact && (
        <p className="text-center text-[11px] text-[var(--text-subtle)] font-medium mt-2">Enter to send · Shift+Enter for new line</p>
      )}
    </div>
  );
}
