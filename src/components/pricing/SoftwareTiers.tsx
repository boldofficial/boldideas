'use client';

import { RevealWords } from '@/components/motion/RevealWords';

import Link from 'next/link';
import { formatMoney } from '@/lib/estimate';
import { useCurrency } from '@/components/site/CurrencyProvider';

// Starting prices from the 2026 service catalogue. Software is always scoped, so it is not in the builder.
const tiers = [
  { name: 'Internal tool', job: 'Replace a spreadsheet or manual process', NGN: 750_000, USD: 2_500, weeks: '3 to 5 weeks' },
  { name: 'MVP', job: 'Launch the first working version of a product', NGN: 1_500_000, USD: 5_000, weeks: '5 to 10 weeks' },
  { name: 'Business application', job: 'Run several processes in one system', NGN: 2_500_000, USD: 9_500, weeks: '8 to 16 weeks' },
  { name: 'SaaS platform', job: 'A commercial product with billing and teams', NGN: 4_500_000, USD: 15_000, weeks: '12 to 24+ weeks' },
];

/** Software and SaaS: starting prices only, because every build is scoped first. */
export function SoftwareTiers() {
  const { currency } = useCurrency();

  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
      <div className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-end">
        <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl">
          <RevealWords text="Software and SaaS" />
        </h2>
        <p className="max-w-[56ch] text-ink-soft md:justify-self-end">
          Web apps, portals and internal tools are scoped with you before we price them. These are the starting points.
        </p>
      </div>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[640px] border-t-2 border-brand-navy text-left">
          <thead>
            <tr className="border-b border-rule text-sm text-ink-soft">
              <th scope="col" className="py-3 pr-4 font-semibold">Build</th>
              <th scope="col" className="py-3 pr-4 font-semibold">For when you need to</th>
              <th scope="col" className="py-3 pr-4 font-semibold">From</th>
              <th scope="col" className="py-3 font-semibold">Usually takes</th>
            </tr>
          </thead>
          <tbody>
            {tiers.map((t) => (
              <tr key={t.name} className="border-b border-rule">
                <th scope="row" className="font-display py-4 pr-4 text-lg font-bold text-brand-navy">{t.name}</th>
                <td className="py-4 pr-4 text-ink">{t.job}</td>
                <td className="py-4 pr-4 font-semibold text-ink">{formatMoney(t[currency], currency)}</td>
                <td className="py-4 text-ink-soft">{t.weeks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Link
        href="/contact?service=software"
        className="mt-8 inline-block border-2 border-brand-navy px-6 py-3.5 font-bold text-brand-navy transition-colors hover:bg-brand-navy hover:text-paper"
      >
        Talk to us about a software project
      </Link>
    </section>
  );
}
