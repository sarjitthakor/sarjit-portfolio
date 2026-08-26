import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { experience } from '@/data/experience';
import { fadeUp, viewportOnce } from '@/lib/animation';

export function Experience() {
  return (
    <Section id="experience">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Five years, four companies, one focus."
          description="Consistent growth from backend fundamentals to end-to-end ownership of Laravel platforms."
        />

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-border sm:block"
          />
          <ol className="space-y-10">
            {experience.map((item) => (
              <motion.li
                key={`${item.company}-${item.period}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="relative sm:pl-10"
              >
                <span
                  aria-hidden
                  className={
                    'absolute left-0 top-1.5 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-bg sm:flex ' +
                    (item.current ? 'bg-accent-bright' : 'bg-ink-muted')
                  }
                />
                <div className="rounded-2xl border border-border bg-bg-surface p-6 transition-colors hover:border-border-strong">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg font-semibold text-ink">{item.role}</h3>
                    <span className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-accent-bright">
                    {item.company} <span className="text-ink-muted">· {item.location}</span>
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ink-muted" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
