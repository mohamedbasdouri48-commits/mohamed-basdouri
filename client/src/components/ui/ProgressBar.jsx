import { cn } from '../../lib/cn';

export default function ProgressBar({ value = 0, className, showLabel }) {
  const v = Math.min(100, Math.max(0, Number(value)));
  return (
    <div className={cn('space-y-1', className)}>
      {showLabel && (
        <div className="flex justify-between text-caption">
          <span>Progress</span>
          <span>{v}%</span>
        </div>
      )}
      <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
        <div
          className="h-full rounded-full bg-[var(--primary)] transition-all duration-500 ease-out"
          style={{ width: `${v}%` }}
        />
      </div>
    </div>
  );
}
