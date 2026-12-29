'use client';

import { useEffect, useRef, useState } from 'react';
import { useAuthStore } from '@/store/authStore';

/**
 * Staff mode reveals Admin and Sign out links in the public header.
 * Turned on by ?staff=true, automatically for admins (unless hidden), or by
 * triple-clicking the logo, which also turns it off again.
 */
export function useStaffMode() {
  const { isAdmin, checkAuth, signOut } = useAuthStore();
  const [staffMode, setStaffMode] = useState(false);
  const clicks = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    checkAuth();
    const hidden = localStorage.getItem('bold_staff_hidden') === 'true';
    const forced = localStorage.getItem('bold_staff_mode') === 'true';
    const viaQuery = new URLSearchParams(window.location.search).get('staff') === 'true';

    let next = staffMode;
    if (viaQuery) {
      localStorage.setItem('bold_staff_mode', 'true');
      localStorage.removeItem('bold_staff_hidden');
      next = true;
    } else if (isAdmin && !hidden) {
      next = true;
    } else if (forced && !hidden) {
      next = true;
    }
    if (next !== staffMode) queueMicrotask(() => setStaffMode(next));
  }, [isAdmin, staffMode]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Attach to the logo link's onClick. Returns true when the click toggled staff mode. */
  const onLogoClick = (e: React.MouseEvent) => {
    clicks.current += 1;
    if (timer.current) clearTimeout(timer.current);
    if (clicks.current === 3) {
      const next = !staffMode;
      setStaffMode(next);
      localStorage.setItem(next ? 'bold_staff_mode' : 'bold_staff_hidden', 'true');
      localStorage.removeItem(next ? 'bold_staff_hidden' : 'bold_staff_mode');
      clicks.current = 0;
      e.preventDefault();
      return true;
    }
    timer.current = setTimeout(() => (clicks.current = 0), 500);
    return false;
  };

  return { showStaffLinks: staffMode && isAdmin, onLogoClick, signOut };
}
