'use client';

import { Minus, Plus } from 'lucide-react';
import type { CatalogItem, Currency } from '@/data/catalog';
import { Checkbox } from '@/components/ui/checkbox';
import { formatMoney } from '@/lib/estimate';
import { cn } from '@/lib/utils';
import { PartNumber } from './PartNumber';

interface Props {
  item: CatalogItem;
  n: number;
  qty: number;
  currency: Currency;
  onChange: (qty: number) => void;
}

function priceLabel(item: CatalogItem, currency: Currency) {
  const once = item.oneTime[currency];
  const monthly = item.monthly?.[currency];
  const unit = item.perUnit ? ` / ${item.perUnit.unitLabel}` : '';
  if (once && monthly) return `${formatMoney(once, currency)} + ${formatMoney(monthly, currency)}/mo`;
  if (monthly) return `${formatMoney(monthly, currency)}/mo`;
  return `${formatMoney(once, currency)}${unit}`;
}

/** One line of the parts list: tick it, or set how many for per-unit parts. */
export function PartRow({ item, n, qty, currency, onChange }: Props) {
  const on = qty > 0;
  const id = `part-${item.id}`;

  return (
    <li className={cn('flex items-center gap-3 border-b border-rule/60 py-2 transition-colors duration-150', on && 'bg-brand-gold/10')}>
      <Checkbox
        id={id}
        checked={on}
        onCheckedChange={(v) => onChange(v ? 1 : 0)}
        className="size-5 rounded-none border-2 border-brand-navy data-[state=checked]:bg-brand-navy data-[state=checked]:text-paper"
      />
      <PartNumber n={n} solid={on} />
      <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer">
        <span className="block text-sm font-semibold leading-tight text-brand-navy">{item.name}</span>
        <span className="block text-xs leading-snug text-ink-soft">{item.detail}</span>
      </label>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-sm font-semibold text-ink">{priceLabel(item, currency)}</span>
        {item.perUnit && on && (
          <div className="flex items-center border border-brand-navy" role="group" aria-label={`How many ${item.perUnit.unitLabel}s`}>
            <button
              type="button"
              aria-label={`One fewer ${item.perUnit.unitLabel}`}
              onClick={() => onChange(qty - 1)}
              className="p-1 text-brand-navy hover:bg-brand-navy/10"
            >
              <Minus className="size-3" strokeWidth={2.5} />
            </button>
            <span className="min-w-7 text-center text-xs font-bold text-brand-navy" aria-live="polite">{qty}</span>
            <button
              type="button"
              aria-label={`One more ${item.perUnit.unitLabel}`}
              disabled={qty >= item.perUnit.max}
              onClick={() => onChange(qty + 1)}
              className="p-1 text-brand-navy hover:bg-brand-navy/10 disabled:opacity-40"
            >
              <Plus className="size-3" strokeWidth={2.5} />
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
