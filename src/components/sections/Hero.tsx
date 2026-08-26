import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { fadeUp, staggerContainer } from '@/lib/animation';

const stats = [
  { label: 'Years of experience', value: '5+' },
  { label: 'Production platforms shipped', value: '10+' },
  { label: 'Domains: fintech, booking, CRM, real estate', value: '4' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-40 md:pb-32 md:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-radial-fade"
        style={{ ['--y' as string]: '-10%' }}
      />
      <div
        aria-hidden
        className="noise-overlay pointer-events-none absolute inset-0 -z-10"
      />

      <Container>
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-4 py-1.5 font-mono text-xs text-ink-secondary"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available for freelance &amp; contract work
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl md:text-6xl"
          >
            Laravel Full Stack Developer building{' '}
            <span className="text-gradient">fast, reliable</span> web platforms.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary"
          >
            I&apos;m Sarjit Thakor — 5+ years designing and shipping Laravel &amp; React
            applications for fintech, booking, CRM, and enterprise clients. REST APIs, payment
            &amp; KYC integrations, and role-based systems that hold up in production.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 flex items-center gap-2 text-sm text-ink-muted">
            <MapPin size={15} />
            Ahmedabad, India — working with clients worldwide
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href="#projects" variant="primary">
              View my work
              <ArrowRight size={16} />
            </LinkButton>
            <LinkButton href="/resume/Sarjit_Thakor_Laravel_Developer.pdf" variant="secondary" download>
              <Download size={16} />
              Download resume
            </LinkButton>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1, 0.3)}
          initial="hidden"
          animate="show"
          className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="bg-bg-surface px-6 py-6 transition-colors hover:bg-bg-elevated"
            >
              <div className="font-display text-3xl font-semibold text-ink">{stat.value}</div>
              <div className="mt-1 text-sm text-ink-muted">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
