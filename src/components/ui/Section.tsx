import type { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
}

export function Section({
  id,
  children,
  className,
}: PropsWithChildren<SectionProps>) {
  return (
    <section id={id} className={cn('relative py-24 md:py-32', className)}>
      {children}
    </section>
  );
}
