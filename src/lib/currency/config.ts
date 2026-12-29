import type { Currency } from '@/data/catalog';

/**
 * Whether the public site shows Naira prices. While this is false, every public
 * page, the package builder, quote requests and the chat assistant use US dollars
 * only, and the currency switch is hidden. The Naira figures stay in
 * src/data/catalog.ts and the software tiers; set this back to true to show them.
 * Admin invoices are not affected.
 */
export const SHOW_NAIRA_PRICES = false;

/** The currency to use for a requested one: Naira only while Naira prices are shown. */
export function allowedCurrency(requested: unknown): Currency {
  return SHOW_NAIRA_PRICES && requested === 'NGN' ? 'NGN' : 'USD';
}

/** How site copy names the currencies prices are listed in. */
export const PRICE_CURRENCIES = SHOW_NAIRA_PRICES ? 'Naira and US dollars' : 'US dollars';
