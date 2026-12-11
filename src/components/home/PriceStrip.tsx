'use client';

import { RevealWords } from '@/components/motion/RevealWords';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { catalog } from '@/data/catalog';
import { formatMoney } from '@/lib/estimate';
import { useCurrency } from '@/components/site/CurrencyProvider';
import { CountUp } from '@/components/motion/CountUp';

/** Starting prices for every service, with the full builder one click away. */
export function PriceStrip() {
  const { currency } = useCurrency();
  const items = [
    ...catalog.map((s) => ({ name: s.name, from: s.base.oneTime[currency] })),
    { name: 'Custom software', from: currency === 'NGN' ? 750_000 : 2_500 },
  ];

  return (
    <section className="border-b-2 border-brand-navy bg-paper-deep">
      <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] text-brand-navy md:text-4xl">
              <RevealWords text="Our prices are public" />
            </h2>
            <p className="mt-3 max-w-[60ch] text-ink-soft">
              Every service starts from a base price. Add only the parts you need and see the total before you talk to us.
            </p>
          </div>
          <Link
            href="/pricing"
            className="group inline-flex items-center gap-2 self-start bg-brand-navy px-5 py-3.5 font-bold text-paper transition-colors hover:bg-ink md:self-auto"
          >
            Build your package
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <dl className="mt-10 grid grid-cols-2 border-l-2 border-t-2 border-brand-navy bg-white lg:grid-cols-5">
          {items.map((it) => (
            <div key={it.name} className="border-b-2 border-r-2 border-brand-navy px-4 py-4 last:col-span-2 lg:last:col-span-1">
              <dt className="text-sm text-ink-soft">{it.name}</dt>
              <dd className="mt-1 text-xl font-bold text-brand-navy">
                <span className="text-sm font-semibold text-ink-soft">from </span>
                <CountUp value={it.from} format={(n) => formatMoney(n, currency)} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
