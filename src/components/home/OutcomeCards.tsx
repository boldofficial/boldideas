'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { PartNumber } from '@/components/builder/PartNumber';
import { cn } from '@/lib/utils';

export interface Outcome {
  outcome: string;
  text: string;
  service: string;
  href: string;
}

/** One colour per card so the deck reads as separate pieces when stacked. */
const tones = [
  { card: 'bg-white text-brand-navy', body: 'text-ink-soft', number: '' },
  { card: 'bg-brand-gold text-brand-navy', body: 'text-ink', number: 'bg-brand-navy text-brand-gold' },
  { card: 'bg-brand-navy text-paper', body: 'text-paper/80', number: '' },
  { card: 'bg-rule text-brand-navy', body: 'text-ink', number: 'bg-brand-navy text-brand-gold' },
  { card: 'bg-paper text-brand-navy', body: 'text-ink-soft', number: '' },
];

const STICK_TOP = 88; // clears the 64px sticky header
const STEP = 14; // each card pins a little lower, so the deck's edges show

/**
 * The outcomes as a deck: each card pins near the top while the next slides
 * over it, and the covered card shrinks and dims a little.
 */
export function OutcomeCards({ items }: { items: Outcome[] }) {
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.current.forEach((card, i) => {
        const next = cards.current[i + 1];
        const face = card?.firstElementChild as HTMLElement | null;
        if (!card || !face) return;
        let covered = 0;
        if (next) {
          const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top - STEP;
          covered = Math.min(Math.max(1 - gap / card.offsetHeight, 0), 1);
        }
        face.style.transform = covered ? `scale(${(1 - covered * 0.06).toFixed(4)})` : '';
        face.style.setProperty('--shade', (covered * 0.3).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <ul className="mt-10 pb-6">
      {items.map((o, i) => {
        const tone = tones[i % tones.length];
        return (
          <li
            key={o.service}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className="sticky mb-6 md:mb-10"
            style={{ top: STICK_TOP + i * STEP }}
          >
            <Link
              href={o.href}
              className={cn(
                'outcome-card group relative grid min-h-[240px] origin-top gap-5 border-2 border-brand-navy p-6 md:grid-cols-[auto_minmax(0,7fr)_minmax(0,5fr)] md:gap-10 md:p-10',
                tone.card,
              )}
            >
              <PartNumber n={i + 1} className={cn('size-9 text-xs', tone.number)} />
              <span className="font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.02em] text-balance md:text-5xl">
                {o.outcome}
              </span>
              <span className="flex flex-col gap-6 md:pt-2">
                <span className={cn('text-lg leading-relaxed', tone.body)}>{o.text}</span>
                <span className="mt-auto inline-flex items-center gap-2 font-bold">
                  {o.service}
                  <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
              <span aria-hidden="true" className="outcome-shade pointer-events-none absolute inset-0 bg-ink" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
