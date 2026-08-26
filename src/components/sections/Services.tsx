import { motion } from 'framer-motion';
import {
  Gauge,
  LayoutDashboard,
  Layers,
  Plug,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/data/services';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animation';

const iconMap: Record<string, LucideIcon> = {
  Layers,
  Plug,
  ShieldCheck,
  Users,
  LayoutDashboard,
  Gauge,
};

export function Services() {
  return (
    <Section id="services">
      <Container>
        <SectionHeading
          eyebrow="What I do"
          title="How I can help your business."
          description="Focused engagements for startups, agencies, and small-to-medium businesses that need reliable Laravel & full-stack delivery."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="rounded-2xl border border-border bg-bg-surface p-6 transition-colors hover:border-border-strong hover:bg-bg-elevated"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-bright">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-base font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
