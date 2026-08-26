import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '@/lib/animation';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={cn('mb-14 max-w-2xl', align === 'center' && 'mx-auto text-center')}
    >
      <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-bright">
        <span className="h-px w-6 bg-accent-bright/70" aria-hidden />
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">{description}</p>
      )}
    </motion.div>
  );
}
