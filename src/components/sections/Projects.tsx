import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { projects } from '@/data/projects';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animation';

export function Projects() {
  return (
    <Section id="projects" className="bg-bg-surface/40">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          title="Platforms built for real businesses."
          description="A sample of production systems — spanning fintech, wellness, real estate, and driving-school domains."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.div key={project.slug} variants={fadeUp}>
              <Card className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent-bright">
                      {project.tagline}
                    </p>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.name}`}
                      className="focus-ring flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-border text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent-bright" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                  {project.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
