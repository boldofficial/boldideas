'use client';

import type { CatalogService } from '@/data/catalog';
import type { Selection } from '@/lib/estimate';
import { PartNumber } from './PartNumber';

/**
 * The small-screen drawing: the base as the bottom plate and each ticked part
 * as a registered layer stacked on top of it.
 */
export function StackedParts({ service, selection }: { service: CatalogService; selection: Selection }) {
  const chosen = service.addOns
    .map((p, i) => ({ ...p, n: i + 1, qty: selection[p.id] ?? 0 }))
    .filter((p) => p.qty > 0);

  return (
    <div className="md:hidden" aria-hidden="true">
      <div className="flex flex-col-reverse">
        <div className="flex items-center gap-2 border-[3px] border-brand-navy bg-white px-3 py-3">
          <PartNumber n={0} />
          <span className="text-sm font-bold text-brand-navy">{service.base.name}</span>
          <span className="ml-auto text-xs text-ink-soft">{service.base.detail}</span>
        </div>
        {chosen.map((p, i) => (
          <div
            key={p.id}
            className="flex items-center gap-2 border-2 border-b-0 border-brand-navy bg-white px-3 py-2"
            style={{ marginLeft: `${(i + 1) * 6}px`, marginRight: `${(i + 1) * 6}px` }}
          >
            <PartNumber n={p.n} />
            <span className="text-xs font-semibold text-brand-navy">{p.name}{p.qty > 1 ? ` × ${p.qty}` : ''}</span>
          </div>
        ))}
      </div>
      {chosen.length === 0 && <p className="mt-2 text-xs text-ink-soft">Tick parts in the list to add them to the base.</p>}
    </div>
  );
}
