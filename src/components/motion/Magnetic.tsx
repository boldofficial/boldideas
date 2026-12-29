'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const REACH = 70; // px around the button where the pull starts
const MAX = 12; // px the button may travel

/**
 * Wraps a button so it drifts toward a nearby cursor and springs back when the
 * cursor leaves. Only on devices with a fine pointer and motion allowed.
 */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const zone = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = zone.current;
    const moving = inner.current;
    if (!el || !moving) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const near =
          e.clientX > r.left - REACH && e.clientX < r.right + REACH && e.clientY > r.top - REACH && e.clientY < r.bottom + REACH;
        if (!near) {
          moving.style.transform = '';
          return;
        }
        const clamp = (n: number) => Math.max(-MAX, Math.min(MAX, n));
        const dx = clamp((e.clientX - (r.left + r.width / 2)) * 0.22);
        const dy = clamp((e.clientY - (r.top + r.height / 2)) * 0.32);
        moving.style.transform = `translate(${dx}px, ${dy}px)`;
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <span ref={zone} className={cn('inline-block', className)}>
      <span ref={inner} className="magnetic-inner block">
        {children}
      </span>
    </span>
  );
}
