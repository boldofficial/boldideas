'use client';

import { useState, useTransition } from 'react';
import { submitContactForm } from '@/actions/contact';
import { SpamTrap } from '@/components/common/SpamTrap';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const field =
  'h-11 rounded-none border-2 border-brand-navy/70 bg-white text-base text-ink placeholder:text-ink-soft/70 focus-visible:border-brand-navy focus-visible:ring-0';
const label = 'mb-1.5 block text-sm font-semibold text-brand-navy';

/** Links from service pages can carry ?service=&type=&features= so the lead arrives with context. */
function leadContext() {
  const params = new URLSearchParams(window.location.search);
  return { service: params.get('service') ?? '', type: params.get('type') ?? '', features: params.get('features') ?? '' };
}

function serviceInterest(service: string, type: string) {
  if (service !== 'websites') return 'Website or AI agent inquiry';
  return type === 'custom-quote' ? 'Custom website quote request' : 'Website inquiry';
}

/** General enquiry form. Saves the message as a CRM lead. */
export function ContactForm() {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    const ctx = leadContext();
    const message =
      String(body.get('message') ?? '').trim() ||
      (ctx.type === 'custom-quote' && ctx.features ? `I would like a custom website quote with these features: ${ctx.features}.` : '');

    if (!message) {
      setError('Please tell us a little about what you need.');
      return;
    }
    body.set('message', message);
    body.set('serviceInterest', serviceInterest(ctx.service, ctx.type));
    for (const key of ['service', 'type', 'features'] as const) if (ctx[key]) body.set(key, ctx[key]);

    setError(null);
    start(async () => {
      try {
        const result = await submitContactForm(body);
        if (result.success) setSent(true);
        else setError(result.error || 'Please check your details and try again.');
      } catch {
        setError('Something went wrong. Please try again, or email us instead.');
      }
    });
  }

  if (sent) {
    return (
      <div className="border-2 border-brand-navy bg-brand-gold/20 p-6" role="status">
        <p className="font-display text-2xl font-extrabold text-brand-navy">Thanks, your message is with us.</p>
        <p className="mt-2 leading-relaxed text-ink">We reply within one working day, usually by email.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-4 text-sm font-semibold text-brand-navy underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5" noValidate>
      <SpamTrap />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Your name *</label>
          <Input id="cf-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Email *</label>
          <Input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>Phone or WhatsApp</label>
          <Input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>Business name</label>
          <Input id="cf-company" name="company" autoComplete="organization" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className={label}>What do you need help with? *</label>
        <Textarea
          id="cf-message"
          name="message"
          rows={5}
          placeholder="For example: we miss calls after hours and want bookings taken automatically."
          className={`${field} h-auto min-h-32`}
        />
      </div>
      {error && <p className="font-semibold text-red-700" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="w-full bg-brand-navy px-6 py-4 font-bold text-paper transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
      >
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
