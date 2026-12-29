'use server';

import { getCatalogService, type Currency } from '@/data/catalog';
import { computeEstimate, describeEstimate, type Selection } from '@/lib/estimate';
import { createWebsiteLead } from '@/lib/website-leads';
import { guardPublicForm, RATE_LIMIT_MESSAGE } from '@/lib/form-guard';
import { allowedCurrency } from '@/lib/currency/config';

export interface QuoteRequestInput {
  serviceSlug: string;
  selection: Selection;
  currency: Currency;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
  /** Spam-check fields from <SpamTrap />. */
  website?: string;
  startedAt?: string;
}

export type QuoteRequestResult = { success: true } | { success: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends a package estimate to the CRM as a lead. The price is recomputed here
 * from the catalogue; whatever total the browser showed is never trusted.
 */
export async function submitQuoteRequest(input: QuoteRequestInput): Promise<QuoteRequestResult> {
  const verdict = await guardPublicForm({ website: input?.website, startedAt: input?.startedAt });
  if (verdict === 'spam') return { success: true };
  if (verdict === 'rate-limited') return { success: false, error: RATE_LIMIT_MESSAGE };

  const name = String(input?.name ?? '').trim().slice(0, 120);
  const email = String(input?.email ?? '').trim().slice(0, 200);
  const currency: Currency = allowedCurrency(input?.currency);
  const service = getCatalogService(String(input?.serviceSlug ?? ''));

  if (!name || !EMAIL_RE.test(email)) {
    return { success: false, error: 'Please add your name and a valid email address.' };
  }
  if (!service) {
    return { success: false, error: 'Please choose a service to estimate.' };
  }

  const selection: Selection = input?.selection && typeof input.selection === 'object' ? input.selection : {};
  const estimate = computeEstimate(service.slug, selection, currency);
  if (!estimate) {
    return { success: false, error: 'Please choose a service to estimate.' };
  }

  const form = new FormData();
  form.set('name', name);
  form.set('email', email);
  form.set('phone', String(input.phone ?? '').slice(0, 40));
  form.set('company', String(input.company ?? '').slice(0, 120));
  form.set('source', 'package_builder');
  form.set('serviceInterest', service.name);
  form.set('package', `${service.name} estimate (${currency})`);
  form.set('features', estimate.lines.slice(1).map((l) => (l.qty > 1 ? `${l.name} x${l.qty}` : l.name)).join(', ') || 'Base only');
  form.set('budget', describeEstimate(estimate));
  form.set('message', String(input.message ?? '').slice(0, 2000));

  const result = await createWebsiteLead(form);
  if (!result?.success) {
    return { success: false, error: 'We could not send your request. Please try again or email us.' };
  }
  return { success: true };
}
