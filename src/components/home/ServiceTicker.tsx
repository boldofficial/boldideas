'use client';

import { Fragment, useEffect, useRef } from 'react';

const WORDS = ['Websites', 'AI receptionists', 'Automation', 'AI video', 'Software', 'Ongoing support'];

/** The mascot's sparkle, used as the separator between words. */
function Sparkle() {
  return (
    <svg viewBox="0 0 20 20" className="mx-4 size-3 shrink-0 fill-brand-gold md:mx-6 md:size-4" aria-hidden="true">
      <path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0 Z" />
    </svg>
  );
}

function Run() {
  return (
    <div className="flex shrink-0 items-center">
      {[...WORDS, ...WORDS, ...WORDS].map((w, i) => (
        <Fragment key={i}>
          <span className="font-display whitespace-nowrap text-base font-bold uppercase tracking-[0.04em] text-brand-navy md:text-xl">
            {w}
          </span>
          <Sparkle />
        </Fragment>
      ))}
    </div>
  );
}

/**
 * A slim band of service names that drifts on its own, speeds up and leans
 * with scroll speed, and reverses when the visitor scrolls back up.
 */
export function ServiceTicker() {
  const band = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    const wrap = band.current;
    if (!el || !wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const anim = el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], {
      duration: 32000,
      iterations: Infinity,
    });
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let dir = 1;
    let boost = 0;
    let lean = 0;

    const tick = (t: number) => {
      const y = window.scrollY;
      const v = (y - lastY) / Math.max(t - lastT, 1); // px per ms, + is down
      lastY = y;
      lastT = t;
      if (Math.abs(v) > 0.05) dir = v > 0 ? 1 : -1;
      boost = Math.max(boost * 0.93, Math.min(Math.abs(v) * 5, 6));
      lean += (Math.max(-7, Math.min(7, v * 5)) - lean) * 0.12;
      anim.playbackRate = dir * (1 + boost);
      el.style.setProperty('--lean', `${(-lean).toFixed(2)}deg`);
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        anim.play();
        lastY = window.scrollY;
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      } else {
        anim.pause();
      }
    });
    io.observe(wrap);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      anim.cancel();
    };
  }, []);

  return (
    <div ref={band} className="overflow-hidden border-b-2 border-brand-navy py-3 md:py-4" aria-hidden="true">
      <div ref={track} className="ticker-track flex w-max">
        <Run />
        <Run />
      </div>
    </div>
  );
}
