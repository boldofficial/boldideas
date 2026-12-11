'use client';

import { useEffect, useRef, useState } from 'react';

const DURATION = 1100;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Counts a number up from zero the first time it scrolls into view. The server
 * render and later value changes (a currency switch) show the real figure.
 */
export function CountUp({ value, format }: { value: number; format: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState<number | null>(null);
  const target = useRef(value);

  useEffect(() => {
    target.current = value;
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      let start: number | null = null;
      const step = (now: number) => {
        start ??= now;
        const t = Math.max(0, (now - start) / DURATION);
        if (t >= 1) {
          setFrame(null);
          return;
        }
        setFrame(Math.round(target.current * easeOutExpo(t)));
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={ref}>{format(frame ?? value)}</span>;
}
