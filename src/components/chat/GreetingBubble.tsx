'use client';

import { useEffect, useRef, useState } from 'react';
import type { GreetingVideo } from '@/data/greeting-video';

type Props = {
  video: GreetingVideo;
  onOpen: () => void;
  onDismiss: () => void;
};

/** Wait this long after load before fetching any video, so it never competes with the page itself. */
const LOAD_DELAY_MS = 2000;

/** True when the visitor asked for less motion or less data: show the still frame instead. */
function prefersStill() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return Boolean(saveData) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** The round launcher with the presenter waving on a silent loop. */
export function GreetingBubble({ video, onOpen, onDismiss }: Props) {
  const [mode, setMode] = useState<'waiting' | 'still' | 'moving'>('waiting');
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setMode(prefersStill() ? 'still' : 'moving'), LOAD_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  // Without a separate preview file, loop just the opening seconds of the full video.
  const loopOpening = () => {
    const el = ref.current;
    if (el && !video.previewSrc && el.currentTime >= video.previewSeconds) el.currentTime = 0;
  };

  const label = `Play a video hello from ${video.presenterName}, then chat with us`;

  return (
    <div className="group relative flex items-center gap-3">
      {mode !== 'waiting' && (
        <span className="pointer-events-none hidden rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-navy shadow-lg sm:block motion-safe:animate-scale-up">
          Hi there 👋 Tap to say hello
        </span>
      )}

      <button
        type="button"
        onClick={onOpen}
        aria-label={label}
        className="relative size-14 overflow-hidden rounded-full bg-brand-navy shadow-2xl ring-4 ring-brand-gold transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-offset-2 sm:size-20"
      >
        {mode === 'moving' && (
          <video
            ref={ref}
            src={video.previewSrc ?? video.src}
            poster={video.posterSrc ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onTimeUpdate={loopOpening}
            className="size-full object-cover"
            style={{ objectPosition: video.focus }}
          />
        )}
        {mode === 'still' && video.posterSrc && (
          // eslint-disable-next-line @next/next/no-img-element -- tiny decorative frame, not worth an Image loader
          <img src={video.posterSrc} alt="" className="size-full object-cover" style={{ objectPosition: video.focus }} />
        )}
        <span className="absolute bottom-1 right-1 flex size-5 items-center justify-center rounded-full bg-brand-gold text-brand-navy shadow sm:size-6" aria-hidden="true">
          <svg className="size-2.5 translate-x-px sm:size-3" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </button>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Hide the video hello"
        className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-white text-brand-navy shadow-md transition-opacity hover:bg-paper sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        <svg className="size-3" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  );
}
