'use client';

import { useState } from 'react';
import type { CatalogService, Currency } from '@/data/catalog';
import { computeEstimate, formatMoney, type Selection } from '@/lib/estimate';
import { PartNumber } from './PartNumber';
import { PartRow } from './PartRow';
import { QuoteForm } from './QuoteForm';

interface Props {
  service: CatalogService;
  selection: Selection;
  currency: Currency;
  onChange: (id: string, qty: number) => void;
}

/** The parts list: base line, every add-on, the live estimate and the quote action. */
export function PartsList({ service, selection, currency, onChange }: Props) {
  const [asking, setAsking] = useState(false);
  const estimate = computeEstimate(service.slug, selection, currency);
  if (!estimate) return null;
  const { base } = service;

  return (
    <div className="border-2 border-brand-navy bg-white p-5">
      <div className="flex items-baseline justify-between gap-3 border-b-2 border-brand-navy pb-3">
        <h3 className="font-display text-lg font-bold text-brand-navy">Parts list</h3>
        <span className="text-xs text-ink-soft">Ready in {base.timeline}</span>
      </div>

      <div className="flex items-center gap-3 border-b border-rule/60 py-2.5">
        <span className="size-5" aria-hidden="true" />
        <PartNumber n={0} />
        <span className="flex-1 text-sm font-semibold text-brand-navy">{base.name} <span className="font-normal text-ink-soft">· {base.detail}</span></span>
        <span className="text-sm font-semibold text-ink">{formatMoney(base.oneTime[currency], currency)}</span>
      </div>

      <ul aria-label={`${service.name} add-ons`}>
        {service.addOns.map((item, i) => (
          <PartRow
            key={item.id}
            item={item}
            n={i + 1}
            qty={selection[item.id] ?? 0}
            currency={currency}
            onChange={(qty) => onChange(item.id, qty)}
          />
        ))}
      </ul>

      {/* On phones the total sticks to the bottom of the screen while the list scrolls;
          the right padding leaves room for the chat button that sits over it. */}
      <div
        className="sticky bottom-0 z-10 -mx-5 mt-4 flex items-end justify-between gap-4 border-t-2 border-brand-navy bg-white py-3 pl-5 pr-20 lg:static lg:mx-0 lg:border-t-0 lg:p-0"
        aria-live="polite"
      >
        <div>
          <p className="text-sm font-semibold text-brand-navy">Your estimate</p>
          {estimate.discount > 0 && (
            <p className="text-xs text-ink-soft">Includes {formatMoney(estimate.discount, currency)} bundle saving</p>
          )}
        </div>
        <div className="text-right">
          <p className="font-display text-4xl font-bold leading-none text-brand-navy md:text-[2.75rem]">
            {formatMoney(estimate.oneTimeTotal, currency)}
          </p>
          {estimate.monthlyTotal > 0 && (
            <p className="mt-1 text-sm font-semibold text-ink">+ {formatMoney(estimate.monthlyTotal, currency)} per month</p>
          )}
        </div>
      </div>

      {asking ? (
        <QuoteForm
          serviceSlug={service.slug}
          serviceName={service.name}
          selection={selection}
          currency={currency}
          onCancel={() => setAsking(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setAsking(true)}
          className="mt-4 w-full bg-brand-navy px-4 py-3.5 text-base font-bold text-paper transition-colors duration-150 hover:bg-ink"
        >
          Send for a quote
        </button>
      )}
      <p className="mt-3 text-xs text-ink-soft">{service.billedSeparately} We confirm every quote before you pay.</p>
    </div>
  );
}
