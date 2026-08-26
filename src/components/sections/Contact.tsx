import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { fadeUp, viewportOnce } from '@/lib/animation';
import { cn } from '@/lib/utils';

interface ContactFormValues {
  name: string;
  email: string;
  budget?: string;
  message: string;
}

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const onSubmit = async (data: ContactFormValues) => {
    setStatus('idle');

    if (!FORM_ENDPOINT) {
      // No form endpoint configured yet — see README "Contact form setup".
      console.warn('VITE_FORM_ENDPOINT is not set. Contact form will not send email.');
      setStatus('error');
      return;
    }

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id="contact" className="bg-bg-surface/40">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something reliable."
            description="Have a Laravel or full-stack project in mind? Tell me a bit about it — I typically reply within a day."
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="rounded-2xl border border-border bg-bg-surface p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className={cn(
                      'focus-ring w-full rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted',
                      errors.name && 'border-red-500/60',
                    )}
                    placeholder="Your name"
                    {...register('name', { required: true })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={cn(
                      'focus-ring w-full rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted',
                      errors.email && 'border-red-500/60',
                    )}
                    placeholder="you@company.com"
                    {...register('email', {
                      required: true,
                      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="budget" className="mb-2 block text-sm font-medium text-ink">
                  Project budget <span className="text-ink-muted">(optional)</span>
                </label>
                <input
                  id="budget"
                  type="text"
                  className="focus-ring w-full rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted"
                  placeholder="e.g. $2,000 – $5,000"
                  {...register('budget')}
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                  Project details
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={cn(
                    'focus-ring w-full resize-none rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted',
                    errors.message && 'border-red-500/60',
                  )}
                  placeholder="Tell me about your project, timeline, and goals."
                  {...register('message', { required: true, minLength: 20 })}
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send message
                    <Send size={16} />
                  </>
                )}
              </Button>

              {status === 'success' && (
                <p className="flex items-center gap-2 text-sm text-emerald-400">
                  <CheckCircle2 size={16} />
                  Thanks — your message has been sent. I&apos;ll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please email me directly at{' '}
                  <a href="mailto:sarjitthakor08@gmail.com" className="underline">
                    sarjitthakor08@gmail.com
                  </a>
                  .
                </p>
              )}
            </form>

            <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-sm text-ink-secondary sm:flex-row sm:items-center sm:justify-between">
              <a
                href="mailto:sarjitthakor08@gmail.com"
                className="flex items-center gap-2 hover:text-ink"
              >
                <Mail size={15} />
                sarjitthakor08@gmail.com
              </a>
              <span className="flex items-center gap-2 text-ink-muted">
                <MapPin size={15} />
                Ahmedabad, India
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
