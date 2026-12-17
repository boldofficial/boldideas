// Server-only spam checks for the public forms and the chat assistant.
//
// Three layers, cheapest first:
// 1. A honeypot field humans never see. Bots that fill every input fill it too.
// 2. A minimum time between the form appearing and being sent. Scripts post instantly.
// 3. A per-IP rate limit, kept in memory. The site runs as one process on one
//    VPS, so a Map is enough; with several instances this would need Redis.

import { headers } from 'next/headers';

export type GuardBucket = 'lead' | 'chat';

const LIMITS: Record<GuardBucket, { max: number; windowMs: number }> = {
  // A real visitor might send a contact form, a quote and a booking; ten in ten minutes is plenty.
  lead: { max: 10, windowMs: 10 * 60_000 },
  // Each chat message costs a model call, so cap it per visitor.
  chat: { max: 30, windowMs: 10 * 60_000 },
};

/** Anything sent faster than this after the form rendered is treated as a script. */
const MIN_FILL_MS = 2_500;

const hits = new Map<string, number[]>();

async function clientIp() {
  const h = await headers();
  const forwarded = h.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || h.get('x-real-ip') || 'unknown';
}

/** Records a hit and reports whether this visitor is over the limit for the bucket. */
export async function isRateLimited(bucket: GuardBucket) {
  const { max, windowMs } = LIMITS[bucket];
  const key = `${bucket}:${await clientIp()}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);

  // Stop the map growing without bound on a long-running server.
  if (hits.size > 5_000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return recent.length > max;
}

export interface TrapFields {
  /** The honeypot input. Must be empty. */
  website?: unknown;
  /** Milliseconds since epoch when the form rendered. */
  startedAt?: unknown;
}

/** True when the submission came from a bot rather than a person. */
export function looksAutomated({ website, startedAt }: TrapFields) {
  if (typeof website === 'string' && website.trim() !== '') return true;
  const started = Number(startedAt);
  if (!Number.isFinite(started) || started <= 0) return true;
  return Date.now() - started < MIN_FILL_MS;
}

export type GuardResult = 'ok' | 'spam' | 'rate-limited';

/**
 * Runs every check for a public form. Callers should answer 'spam' with a fake
 * success, so bots get no signal to adapt to, and 'rate-limited' with a real error.
 */
export async function guardPublicForm(trap: TrapFields, bucket: GuardBucket = 'lead'): Promise<GuardResult> {
  if (looksAutomated(trap)) return 'spam';
  if (await isRateLimited(bucket)) return 'rate-limited';
  return 'ok';
}

export function trapFromFormData(formData: FormData): TrapFields {
  return { website: formData.get('website'), startedAt: formData.get('startedAt') };
}

export const RATE_LIMIT_MESSAGE = 'You have sent several requests in a short time. Please wait a few minutes, or email admin@getboldideas.com.';
