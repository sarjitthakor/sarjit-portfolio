import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { skillGroups } from '@/data/skills';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animation';

export function Skills() {
  return (
    <Section id="skills" className="bg-bg-surface/40">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="A full toolkit for shipping Laravel products."
          description="From database schema to deployed UI — the stack I use to take a project from spec to production."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              className="rounded-2xl border border-border bg-bg-elevated p-6"
            >
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-bright">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
