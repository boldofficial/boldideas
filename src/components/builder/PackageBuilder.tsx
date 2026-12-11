'use client';

import { useState } from 'react';
import { catalog, getCatalogService } from '@/data/catalog';
import type { Selection } from '@/lib/estimate';
import { cn } from '@/lib/utils';
import { useCurrency } from '@/components/site/CurrencyProvider';
import { AssemblyDrawing } from './AssemblyDrawing';
import { PartsList } from './PartsList';
import { StackedParts } from './StackedParts';

interface Props {
  initialSlug?: string;
  /** Rendered above the drawing, left column (the page headline in the hero). */
  lead?: React.ReactNode;
  showTabs?: boolean;
}

/**
 * Base plus add-ons, assembled live. The drawing and the parts list share one
 * selection, so ticking a part in either place updates both and the total.
 */
export function PackageBuilder({ initialSlug = 'websites', lead, showTabs = true }: Props) {
  const { currency } = useCurrency();
  const [slug, setSlug] = useState(initialSlug);
  const [selections, setSelections] = useState<Record<string, Selection>>({});
  const service = getCatalogService(slug) ?? catalog[0];
  const selection = selections[service.slug] ?? {};

  const setQty = (id: string, qty: number) =>
    setSelections((prev) => ({ ...prev, [service.slug]: { ...prev[service.slug], [id]: Math.max(0, qty) } }));
  const toggle = (id: string) => setQty(id, (selection[id] ?? 0) > 0 ? 0 : 1);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,440px)] lg:gap-12">
      <div className="min-w-0">
        {lead}
        {showTabs && (
          <div role="tablist" aria-label="Choose a service" className="mt-5 flex flex-wrap gap-2">
            {catalog.map((s) => (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={s.slug === service.slug}
                onClick={() => setSlug(s.slug)}
                className={cn(
                  'border-2 px-3 py-1.5 text-sm font-semibold transition-colors duration-150',
                  s.slug === service.slug
                    ? 'border-brand-navy bg-brand-navy text-paper'
                    : 'border-brand-navy/30 text-brand-navy hover:border-brand-navy',
                )}
              >
                {s.name}
              </button>
            ))}
          </div>
        )}
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">{service.tagline}</p>
        <div className="mt-3">
          <AssemblyDrawing service={service} selection={selection} currency={currency} onToggle={toggle} />
          <StackedParts service={service} selection={selection} />
        </div>
      </div>
      <PartsList service={service} selection={selection} currency={currency} onChange={setQty} />
    </div>
  );
}
