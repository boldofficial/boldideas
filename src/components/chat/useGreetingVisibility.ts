'use client';

import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'bi-greeting-video';

/** What we remember about this visitor and the welcome video, in localStorage. */
export type GreetingHistory = {
  /** Times the visitor has loaded the site (client-side page changes do not count). */
  visits: number;
  /** When they last closed the video bubble without watching (ms since epoch). */
  dismissedAt: number | null;
  /** When they last watched the video to the end, or skipped through to chat. */
  watchedAt: number | null;
};

const EMPTY: GreetingHistory = { visits: 0, dismissedAt: null, watchedAt: null };

/**
 * Decides whether this visitor sees the video bubble or the plain chat icon.
 *
 * TODO(you): this is a business call. Showing the face to every returning
 * visitor gets it seen, but a video that keeps coming back after someone
 * closed it starts to feel pushy. Things to weigh: how long a dismissal should
 * last, whether people who already watched it should see it again (e.g. on a
 * later visit when they may be ready to buy), and whether a first-page visitor
 * should get it at once or only after browsing a little.
 */
export function shouldShowGreeting(history: GreetingHistory, now: number): boolean {
  const DAY = 24 * 60 * 60 * 1000;
  if (history.watchedAt && now - history.watchedAt < 30 * DAY) return false;
  if (history.dismissedAt && now - history.dismissedAt < 7 * DAY) return false;
  return true;
}

function read(): GreetingHistory {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return EMPTY;
  }
}

function write(history: GreetingHistory) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // Private mode or storage full: the bubble just comes back next time.
  }
}

// Decided once per page load and shared by every reader, so a client-side
// navigation does not count as another visit.
let decided: boolean | null = null;
const listeners = new Set<() => void>();

function decide(): boolean {
  if (decided === null) {
    const history = read();
    const next = { ...history, visits: history.visits + 1 };
    write(next);
    decided = shouldShowGreeting(next, Date.now());
  }
  return decided;
}

function remember(field: 'dismissedAt' | 'watchedAt') {
  write({ ...read(), [field]: Date.now() });
  decided = false;
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/**
 * The server always renders the plain chat icon (it has no localStorage);
 * React then switches to the real answer in the browser without a mismatch.
 */
export function useGreetingVisibility(enabled: boolean) {
  const visible = useSyncExternalStore(subscribe, () => enabled && decide(), () => false);

  return {
    visible,
    dismiss: useCallback(() => remember('dismissedAt'), []),
    markWatched: useCallback(() => remember('watchedAt'), []),
  };
}
