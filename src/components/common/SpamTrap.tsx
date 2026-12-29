'use client';

import { useEffect, useRef } from 'react';

/**
 * Hidden fields for the server's spam check (see src/lib/form-guard.ts):
 * a honeypot people never see, and the time the form appeared.
 * Put it inside any public <form>; FormData picks both up.
 */
export function SpamTrap() {
  const startedAt = useRef<HTMLInputElement>(null);
  // Set on mount, not during render, so the server and browser HTML match.
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  return (
    <>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />
    </>
  );
}
