import type { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

export function Badge({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-bg-elevated px-3 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink',
        className,
      )}
    >
      {children}
    </span>
  );
}
