'use client';

import { RevealWords } from '@/components/motion/RevealWords';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { catalog } from '@/data/catalog';
import { formatMoney } from '@/lib/estimate';
import { useCurrency } from '@/components/site/CurrencyProvider';

const detailHref: Record<string, string> = {
  websites: '/services/websites',
  'ai-receptionist': '/services/ai-agents',
  automation: '/services/workflow-automation',
  'ai-video': '/pricing?service=ai-video',
};

/** The sheet index: every service, its base price and how long it takes. */
export function ServiceIndex({ showHeading = true }: { showHeading?: boolean }) {
  const { currency } = useCurrency();

  const rows = catalog.map((s) => ({
    key: s.slug,
    name: s.name,
    line: s.tagline,
    from: formatMoney(s.base.oneTime[currency], currency) + (s.base.monthly ? ` + ${formatMoney(s.base.monthly[currency], currency)}/mo` : ''),
    timeline: s.base.timeline,
    href: detailHref[s.slug],
  }));
  rows.push({
    key: 'software',
    name: 'Software and SaaS',
    line: 'Web apps, portals and internal tools, scoped with you.',
    from: currency === 'NGN' ? 'From ₦750,000' : 'From $2,500',
    timeline: '3 to 24 weeks, scoped with you',
    href: '/contact?service=software',
  });

  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
      {showHeading && (
        <div className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-end">
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl">
            <RevealWords text="Five things we build" />
          </h2>
          <p className="max-w-[56ch] text-base leading-relaxed text-ink-soft md:justify-self-end">
            Each starts from a base package with a fixed price. Everything else is an add-on you can see, price and leave out.
          </p>
        </div>
      )}

      <div className={showHeading ? 'mt-10 border-t-2 border-brand-navy' : 'border-t-2 border-brand-navy'}>
        {rows.map((r) => (
          <Link
            key={r.key}
            href={r.href}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-rule py-5 transition-colors hover:bg-white md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)_auto] md:px-3"
          >
            <span className="font-display text-xl font-bold text-brand-navy md:text-2xl">{r.name}</span>
            <ArrowRight className="size-5 text-brand-navy transition-transform duration-200 group-hover:translate-x-1 md:order-last" />
            <span className="col-span-2 text-sm text-ink-soft md:col-span-1">{r.line}</span>
            <span className="col-span-2 text-sm md:col-span-1">
              <span className="font-semibold text-ink">{r.from}</span>
              <span className="block text-xs text-ink-soft">{r.timeline}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
