'use client';

import { useEffect, useRef } from 'react';

const EYES = [183, 217]; // eye centres on x; both at y 145
const EYE_Y = 145;
const REST = { x: 3, y: -3 }; // the glance up-right the mascot holds by default
const MAX_X = 5;
const MAX_Y = 6;

/** The mascot's pupils: they follow the cursor on desktop and glance up-right otherwise. */
export function MascotPupils() {
  const pupils = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const first = pupils.current[0];
    const svg = first?.ownerSVGElement;
    if (!svg || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const ctm = svg.getScreenCTM();
        if (!ctm) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
        EYES.forEach((cx, i) => {
          const dx = p.x - cx;
          const dy = p.y - EYE_Y;
          const dist = Math.hypot(dx, dy) || 1;
          const reach = Math.min(1, dist / 80);
          const x = (dx / dist) * MAX_X * reach;
          const y = (dy / dist) * MAX_Y * reach;
          pupils.current[i]?.style.setProperty('transform', `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`);
        });
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      {EYES.map((cx, i) => (
        <circle
          key={cx}
          ref={(el) => {
            pupils.current[i] = el;
          }}
          className="mascot-pupil fill-brand-navy"
          cx={cx}
          cy={EYE_Y}
          r="6"
          style={{ transform: `translate(${REST.x}px, ${REST.y}px)` }}
        />
      ))}
    </>
  );
}
