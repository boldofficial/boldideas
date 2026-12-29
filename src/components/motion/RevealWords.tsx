'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

/**
 * A heading's words slide up from behind a mask, one after another, the first
 * time the heading scrolls into view. Reduced motion and no-JS show the text
 * as is (see .reveal-words in globals.css and the noscript rule in the layout).
 */
export function RevealWords({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    // Reveal once the heading's top passes 92% of the screen height. Checking
    // position on scroll (not only on intersection) also catches a heading the
    // visitor jumped past, so nothing stays hidden.
    const check = () => {
      raf = 0;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        setShown(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const words = text.split(' ');
  return (
    <span ref={ref} className="reveal-words" data-reveal={shown ? 'shown' : 'pending'}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="reveal-word">
            <span style={{ transitionDelay: `${i * 45}ms` }}>{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}
