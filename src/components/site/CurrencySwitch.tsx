'use client';

import { useCurrency } from './CurrencyProvider';
import type { Currency } from '@/data/catalog';
import { cn } from '@/lib/utils';
import { SHOW_NAIRA_PRICES } from '@/lib/currency/config';

const options: { value: Currency; label: string; name: string }[] = [
  { value: 'NGN', label: '₦ NGN', name: 'Naira' },
  { value: 'USD', label: '$ USD', name: 'US dollars' },
];

export function CurrencySwitch({ tone = 'ink', className }: { tone?: 'ink' | 'paper'; className?: string }) {
  const { currency, setCurrency } = useCurrency();
  // With one currency there is nothing to switch.
  if (!SHOW_NAIRA_PRICES) return null;

  return (
    <div
      role="radiogroup"
      aria-label="Show prices in"
      className={cn('inline-flex border-2 text-xs font-semibold', tone === 'ink' ? 'border-brand-navy' : 'border-paper/70', className)}
    >
      {options.map((o) => {
        const active = o.value === currency;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`Prices in ${o.name}`}
            onClick={() => setCurrency(o.value)}
            className={cn(
              'px-3 py-1.5 transition-colors duration-150',
              tone === 'ink'
                ? active ? 'bg-brand-navy text-paper' : 'text-brand-navy hover:bg-brand-navy/10'
                : active ? 'bg-paper text-brand-navy' : 'text-paper hover:bg-paper/15',
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
