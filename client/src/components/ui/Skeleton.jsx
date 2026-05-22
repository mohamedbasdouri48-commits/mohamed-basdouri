import { cn } from '../../lib/cn';

export function Skeleton({ className }) {
  return <div className={cn('skeleton', className)} aria-hidden />;
}

export function SkeletonCard() {
  return (
    <div className="ui-card ui-card-padded space-y-3">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-8 w-1/2" />
      <Skeleton className="h-3 w-full" />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex gap-4 items-center p-4 border border-[var(--border)] rounded-[var(--radius-lg)]">
      <Skeleton className="h-14 w-20 shrink-0 rounded-[var(--radius)]" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-2 w-full" />
      </div>
    </div>
  );
}
