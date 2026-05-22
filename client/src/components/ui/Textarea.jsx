import { useRef, useEffect } from 'react';
import { cn } from '../../lib/cn';

export default function Textarea({ value, onChange, placeholder, className, minRows = 1, maxRows = 6, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const lineHeight = 22;
    const max = maxRows * lineHeight;
    el.style.height = `${Math.min(el.scrollHeight, max)}px`;
  }, [value, maxRows]);

  return (
    <textarea
      ref={ref}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={minRows}
      className={cn(
        'w-full px-3 py-2.5 text-sm rounded-[var(--radius-lg)] resize-none',
        'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]',
        'placeholder:text-[var(--text-subtle)]',
        'focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-muted)]',
        'transition-colors duration-[var(--transition)]',
        className
      )}
      {...props}
    />
  );
}
