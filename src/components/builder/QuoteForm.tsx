'use client';

import { useState, useTransition } from 'react';
import { submitQuoteRequest } from '@/actions/quotes';
import { SpamTrap } from '@/components/common/SpamTrap';
import type { Currency } from '@/data/catalog';
import type { Selection } from '@/lib/estimate';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface Props {
  serviceSlug: string;
  serviceName: string;
  selection: Selection;
  currency: Currency;
  onCancel: () => void;
}

const field = 'rounded-none border-2 border-brand-navy/70 bg-white text-ink placeholder:text-ink-soft/70 focus-visible:border-brand-navy focus-visible:ring-0';

/** Inline form that sends the current estimate to the team as a quote request. */
export function QuoteForm({ serviceSlug, serviceName, selection, currency, onCancel }: Props) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError(null);
    start(async () => {
      const result = await submitQuoteRequest({
        serviceSlug,
        selection,
        currency,
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        phone: String(data.get('phone') ?? ''),
        company: String(data.get('company') ?? ''),
        message: String(data.get('message') ?? ''),
        website: String(data.get('website') ?? ''),
        startedAt: String(data.get('startedAt') ?? ''),
      });
      if (result.success) setSent(true);
      else setError(result.error);
    });
  }

  if (sent) {
    return (
      <div className="mt-4 border-2 border-brand-navy bg-brand-gold/20 p-4" role="status">
        <p className="font-semibold text-brand-navy">Request received.</p>
        <p className="mt-1 text-sm text-ink">
          We will check the scope of your {serviceName} request and reply within one working day with a confirmed quote.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative mt-4 space-y-2.5" noValidate>
      <SpamTrap />
      <p className="text-sm text-ink">Where should we send your confirmed quote?</p>
      <Input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className={field} />
      <Input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={field} />
      <div className="grid grid-cols-2 gap-2.5">
        <Input name="phone" type="tel" autoComplete="tel" placeholder="Phone or WhatsApp" aria-label="Phone or WhatsApp" className={field} />
        <Input name="company" autoComplete="organization" placeholder="Business name" aria-label="Business name" className={field} />
      </div>
      <Textarea name="message" rows={2} placeholder="Anything we should know? (optional)" aria-label="Message" className={field} />
      {error && <p className="text-sm font-semibold text-red-700" role="alert">{error}</p>}
      <div className="flex items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={pending}
          className="flex-1 bg-brand-navy px-4 py-3 text-sm font-bold text-paper transition-colors hover:bg-ink disabled:opacity-60"
        >
          {pending ? 'Sending…' : 'Send my request'}
        </button>
        <button type="button" onClick={onCancel} className="px-2 py-3 text-sm font-semibold text-ink-soft underline hover:text-brand-navy">
          Back
        </button>
      </div>
    </form>
  );
}
