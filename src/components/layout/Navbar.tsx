import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/nav';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useActiveSection(navLinks.map((l) => l.href.replace('#', '')));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled ? 'bg-bg/80 backdrop-blur-lg border-b border-border' : 'bg-transparent',
      )}
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-accent-blue via-accent to-accent-bright"
        style={{ scaleX: progress }}
      />
      <Container className="flex h-20 items-center justify-between py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-ink">
          Sarjit<span className="text-accent-bright">.</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'focus-ring rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink',
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <LinkButton href="#contact" variant="primary" className="px-5 py-2.5 text-sm">
            Let&apos;s talk
          </LinkButton>
        </div>

        <button
          className="focus-ring -mr-2 rounded-lg p-2 text-ink md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-border bg-bg md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded-lg px-3 py-2.5 text-sm font-medium text-ink-secondary hover:bg-bg-elevated hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <LinkButton
                href="#contact"
                variant="primary"
                onClick={() => setOpen(false)}
                className="mt-2 w-full"
              >
                Let&apos;s talk
              </LinkButton>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
