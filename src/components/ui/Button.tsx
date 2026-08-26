import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'focus-ring inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-200 px-6 py-3 disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white shadow-glow hover:bg-accent-bright active:scale-[0.98]',
  secondary:
    'bg-bg-elevated text-ink border border-border hover:border-border-strong hover:bg-bg-overlay active:scale-[0.98]',
  ghost: 'text-ink-secondary hover:text-ink',
};

interface CommonProps {
  variant?: Variant;
  className?: string;
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: PropsWithChildren<CommonProps & ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  variant = 'primary',
  className,
  children,
  ...props
}: PropsWithChildren<CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>>) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {children}
    </a>
  );
}
