import type { HTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

export function Card({
  children,
  className,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-border bg-bg-surface p-6 shadow-card transition-colors duration-300 hover:border-border-strong',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
