'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { GreetingVideo } from '@/data/greeting-video';

type Props = {
  video: GreetingVideo;
  onChat: () => void;
  onClose: () => void;
  onEnded: () => void;
};

/** Keeps the cues loading and firing, but stops the browser drawing them itself. */
function hideNativeCaptions(track: TextTrack) {
  track.mode = 'hidden';
}

/** The opened welcome video: plays with sound from the start, then hands over to chat. */
export function GreetingPlayer({ video, onChat, onClose, onEnded }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ended, setEnded] = useState(false);
  const [caption, setCaption] = useState('');

  // Start with sound. Safari can refuse that outside the tap itself; then play muted and let them unmute.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.play().catch(() => {
      el.muted = true;
      setMuted(true);
      void el.play().catch(() => setPaused(true));
    });
  }, []);

  // Draw captions ourselves: the browser's own would sit under the buttons at the bottom.
  useEffect(() => {
    const track = ref.current?.textTracks[0];
    if (!track) return;
    hideNativeCaptions(track);
    const show = () => {
      const cues = Array.from(track.activeCues ?? []) as VTTCue[];
      setCaption(cues.map((cue) => cue.text).join(' '));
    };
    track.addEventListener('cuechange', show);
    return () => track.removeEventListener('cuechange', show);
  }, []);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const togglePlay = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      if (el.ended) setEnded(false);
      void el.play();
    } else el.pause();
  };

  const toggleMute = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const iconButton = 'flex size-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60';

  return (
    <div
      role="dialog"
      aria-label={`Video message from ${video.presenterName}`}
      className="absolute bottom-16 right-0 aspect-[9/16] max-h-[calc(100dvh-6rem)] w-[min(300px,calc(100vw-2rem))] overflow-hidden rounded-[2rem] bg-ink shadow-2xl animate-scale-up origin-bottom-right sm:bottom-24"
    >
      <video
        ref={ref}
        src={video.src}
        poster={video.posterSrc ?? undefined}
        playsInline
        preload="auto"
        onClick={togglePlay}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
        onEnded={() => {
          setEnded(true);
          onEnded();
        }}
        className="size-full cursor-pointer object-cover"
        style={{ objectPosition: video.focus }}
      >
        {video.captionsSrc && <track kind="captions" src={video.captionsSrc} srcLang="en" label="English" default />}
      </video>

      <div className="absolute inset-x-4 top-3 h-1 overflow-hidden rounded-full bg-white/25" aria-hidden="true">
        <div className="h-full bg-brand-gold transition-[width] duration-200 ease-linear" style={{ width: `${progress * 100}%` }} />
      </div>

      <div className="absolute right-3 top-6 flex gap-2">
        <button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted} className={iconButton}>
          <svg className="size-4" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H2v6h4l5 4V5z" />
            {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
          </svg>
        </button>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close video" className={iconButton}>
          <svg className="size-4" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"><path d="M6 18 18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {paused && (
        <button type="button" onClick={togglePlay} aria-label={ended ? 'Watch again' : 'Play'} className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-gold text-brand-navy shadow-xl">
          <svg className="size-7 translate-x-0.5" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent px-5 pb-5 pt-16">
        {caption && (
          <p className="mb-3 text-center text-sm font-semibold leading-snug text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.8)]" aria-hidden="true">
            {caption}
          </p>
        )}
        <p className="text-sm font-black text-white">{video.presenterName}</p>
        <p className="mb-4 text-xs text-white/70">{video.presenterRole}</p>
        <div className="flex gap-2">
          <button type="button" onClick={onChat} className="flex-1 rounded-full bg-brand-gold px-4 py-2.5 text-sm font-black text-brand-navy transition-transform hover:scale-[1.02]">
            Chat with us
          </button>
          <Link href="/book" onClick={onClose} className="rounded-full border border-white/40 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10">
            Book a call
          </Link>
        </div>
      </div>
    </div>
  );
}
