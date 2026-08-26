import { Github, Linkedin, Mail } from 'lucide-react';
import { socialLinks } from '@/data/nav';
import { Container } from '@/components/ui/Container';

const iconMap = { Github, Linkedin, Mail };

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-surface/60">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <p className="text-sm text-ink-muted">
          © {new Date().getFullYear()} Sarjit Thakor. Built with React, Tailwind CSS &amp; Framer
          Motion.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon as keyof typeof iconMap];
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={link.label}
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </Container>
    </footer>
  );
}
