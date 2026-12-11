'use client';

import type { CatalogService, Currency } from '@/data/catalog';
import { formatMoney, type Selection } from '@/lib/estimate';
import { cn } from '@/lib/utils';
import { PartNumber } from './PartNumber';

interface Props {
  service: CatalogService;
  selection: Selection;
  currency: Currency;
  onToggle: (id: string) => void;
}

/** Vertical position (in %) of slot i of n in a column. */
const slotY = (i: number, n: number) => (n === 1 ? 50 : 8 + (i * 84) / (n - 1));

/**
 * The exploded drawing: the base in the middle, every add-on as a numbered
 * part on a leader line. Ticked parts turn solid and slide in against the base.
 */
export function AssemblyDrawing({ service, selection, currency, onToggle }: Props) {
  const { base, addOns } = service;
  const left = addOns.slice(0, Math.ceil(addOns.length / 2));
  const right = addOns.slice(left.length);
  const columns = [
    { side: 'left' as const, parts: left, offset: 0 },
    { side: 'right' as const, parts: right, offset: left.length },
  ];

  return (
    <div className="relative hidden aspect-[16/10] w-full md:block" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {columns.flatMap(({ side, parts }) =>
          parts.map((p, i) => {
            const y = slotY(i, parts.length);
            const on = (selection[p.id] ?? 0) > 0;
            const baseY = 22 + ((y - 8) / 84) * 56;
            return (
              <line
                key={p.id}
                x1={side === 'left' ? 25 : 75}
                y1={y}
                x2={side === 'left' ? 35 : 65}
                y2={baseY}
                vectorEffect="non-scaling-stroke"
                className={cn('transition-[stroke] duration-200', on ? 'stroke-brand-navy' : 'stroke-rule')}
                strokeWidth={on ? 2 : 1.25}
                strokeDasharray={on ? undefined : '4 4'}
              />
            );
          }),
        )}
      </svg>

      <div className="absolute inset-y-[18%] left-[35%] right-[35%] flex flex-col border-[3px] border-brand-navy bg-white p-4 lg:p-5">
        <div className="flex items-center gap-2">
          <PartNumber n={0} solid />
          <span className="text-sm font-bold text-brand-navy">{base.name}</span>
        </div>
        <p className="mt-1 text-xs text-ink-soft">{base.detail}</p>
        <ul className="mt-3 space-y-1 text-xs leading-snug text-ink">
          {base.includes.slice(0, 4).map((line) => (
            <li key={line} className="border-t border-rule/50 pt-1">{line}</li>
          ))}
        </ul>
        <p className="mt-auto pt-3 text-lg font-bold text-brand-navy">
          {formatMoney(base.oneTime[currency], currency)}
          {base.monthly && <span className="text-xs font-semibold text-ink-soft"> + {formatMoney(base.monthly[currency], currency)}/mo</span>}
        </p>
      </div>

      {columns.flatMap(({ side, parts, offset }) =>
        parts.map((p, i) => {
          const on = (selection[p.id] ?? 0) > 0;
          return (
            <button
              key={p.id}
              type="button"
              tabIndex={-1}
              onClick={() => onToggle(p.id)}
              style={{ top: `${slotY(i, parts.length)}%` }}
              className={cn(
                'absolute flex w-[24%] -translate-y-1/2 items-center gap-2 border-2 bg-white px-2 py-1.5 text-left text-xs font-semibold leading-tight transition-[transform,border-color,color,background-color] duration-200 ease-out',
                side === 'left' ? 'left-0' : 'right-0 flex-row-reverse text-right',
                on
                  ? cn('border-brand-navy text-brand-navy', side === 'left' ? 'translate-x-3' : '-translate-x-3')
                  : 'border-dashed border-rule bg-paper/80 text-ink-soft hover:border-brand-navy hover:text-brand-navy',
              )}
            >
              <PartNumber n={offset + i + 1} solid={on} />
              <span className="min-w-0 flex-1">{p.name}</span>
            </button>
          );
        }),
      )}
    </div>
  );
}
