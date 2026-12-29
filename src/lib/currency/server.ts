import { cookies, headers } from 'next/headers';
import type { Currency } from '@/data/catalog';
import { SHOW_NAIRA_PRICES } from './config';

export const CURRENCY_COOKIE = 'bi_currency';

/**
 * The currency a visitor sees first: their saved choice, else Naira for
 * visitors in Nigeria (from the CDN's country header), else US dollars.
 * Always US dollars while Naira prices are hidden (see ./config).
 */
export async function getInitialCurrency(): Promise<Currency> {
  if (!SHOW_NAIRA_PRICES) return 'USD';

  const saved = (await cookies()).get(CURRENCY_COOKIE)?.value;
  if (saved === 'NGN' || saved === 'USD') return saved;

  const h = await headers();
  const country = h.get('cf-ipcountry') ?? h.get('x-vercel-ip-country') ?? h.get('x-country-code');
  return country?.toUpperCase() === 'NG' ? 'NGN' : 'USD';
}
