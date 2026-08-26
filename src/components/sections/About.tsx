import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUp, viewportOnce } from '@/lib/animation';

const focusAreas = [
  {
    title: 'Backend-first, full-stack capable',
    body: 'Deep Laravel & PHP foundations, extended with React front ends — I ship the whole feature, not just the API.',
  },
  {
    title: 'Production-grade thinking',
    body: 'Query optimization, caching, queues, and role-based access — built to hold up under real traffic, not just demos.',
  },
  {
    title: 'Regulated & real-time domains',
    body: 'Hands-on experience with fintech compliance, KYC workflows, and real-time features across booking and CRM platforms.',
  },
];

export function About() {
  return (
    <Section id="about">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading
            eyebrow="About"
            title="Senior backend ownership, growing full-stack range."
            description="I focus on building web platforms that are correct, fast, and maintainable — the kind of codebase a team can still move quickly in a year from now."
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-8"
          >
            <p className="text-base leading-relaxed text-ink-secondary">
              I&apos;m a PHP/Laravel developer with 5+ years of experience building fintech,
              booking, CRM, and enterprise web applications. My work spans secure remittance
              systems, real-time booking engines, multi-role real estate platforms, and
              driving-school scheduling software — all in production, serving real users.
            </p>
            <p className="text-base leading-relaxed text-ink-secondary">
              Recently I&apos;ve expanded into React for frontend integration, so I can now
              deliver a complete Laravel + React application end to end — without losing the
              backend rigor that fintech and compliance-heavy projects demand.
            </p>

            <div className="grid gap-5 sm:grid-cols-1">
              {focusAreas.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <h3 className="font-display text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.body}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
