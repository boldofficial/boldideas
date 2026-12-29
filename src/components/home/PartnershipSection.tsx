'use client';

import { RevealWords } from '@/components/motion/RevealWords';

import { useEffect, useRef, useState } from 'react';
import { getCatalogService } from '@/data/catalog';
import { formatMoney } from '@/lib/estimate';
import { useCurrency } from '@/components/site/CurrencyProvider';
import { PartNumber } from '@/components/builder/PartNumber';
import { cn } from '@/lib/utils';

const steps = [
  {
    title: 'We look at the whole business',
    text: 'An audit of how you sell, serve customers and run the back office, to find where technology and AI would make a real difference.',
  },
  {
    title: 'We recommend what works best, not what costs most',
    text: 'Sometimes the answer is a free tool, or one you already pay for. When it is, we tell you and help you set it up.',
  },
  {
    title: 'We build only what earns its place',
    text: 'When something does need building, you see the price of every part before we start.',
  },
  {
    title: 'We stay on as your partner',
    text: 'Maintenance plans keep your website and systems updated, monitored and improving, and we add the next piece when your business is ready.',
  },
];

/** Share of the step list the gold line has drawn through, driven by scroll. */
function useDrawProgress() {
  const list = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(() => setProgress(1));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = list.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const drawn = (window.innerHeight * 0.62 - r.top) / r.height;
      setProgress(Math.min(Math.max(drawn, 0), 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { list, progress };
}

/** After launch: the partnership, told in the order it happens, with a line that draws through it. */
export function PartnershipSection() {
  const { currency } = useCurrency();
  const { list, progress } = useDrawProgress();
  const upkeep = getCatalogService('websites')?.addOns.find((a) => a.id === 'care')?.monthly?.[currency];

  return (
    <section className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <div>
        <h2 className="font-display max-w-[16ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy text-balance md:text-5xl">
          <RevealWords text="Still here long after launch" />
        </h2>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-ink">
          We measure our work by how your business grows. That means honest advice, even when the best answer is not
          something we sell.
        </p>
        {upkeep !== undefined && (
          <p className="mt-6 inline-block border-2 border-brand-navy bg-white px-4 py-3 text-sm text-ink">
            Website maintenance from <strong className="text-brand-navy">{formatMoney(upkeep, currency)} a month</strong>
          </p>
        )}
      </div>

      <ol ref={list} className="relative border-t-2 border-brand-navy">
        <span aria-hidden="true" className="absolute bottom-10 left-[11px] top-10 w-0.5 bg-rule/60">
          <span className="block h-full origin-top bg-brand-gold" style={{ transform: `scaleY(${progress})` }} />
        </span>
        {steps.map((s, i) => {
          const lit = progress >= (i + 0.35) / steps.length;
          return (
            <li key={s.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 border-b border-rule py-6">
              <PartNumber
                n={i + 1}
                solid={lit}
                className={cn('mt-0.5 transition-[background-color,color,transform] duration-300', lit ? 'scale-110' : 'bg-paper')}
              />
              <div>
                <h3 className="text-xl font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
