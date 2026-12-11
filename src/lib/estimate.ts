import { getCatalogService, type Currency, type Money } from '@/data/catalog';

/** Add-on id mapped to how many the visitor wants (1 for on/off add-ons). */
export type Selection = Record<string, number>;

export interface EstimateLine {
  id: string;
  name: string;
  qty: number;
  oneTime: number;
  monthly: number;
}

export interface Estimate {
  serviceSlug: string;
  currency: Currency;
  lines: EstimateLine[];
  oneTimeSubtotal: number;
  discount: number;
  oneTimeTotal: number;
  monthlyTotal: number;
}

const zero: Money = { NGN: 0, USD: 0 };

/**
 * Bundle discount on the one-time subtotal, in the estimate's currency.
 *
 * The business decision: should building a bigger package cost less per part?
 * A discount rewards fuller packages and makes the bundle the obvious choice;
 * no discount keeps margins simple and every add-on price honest on its own.
 *
 * @param addOnCount how many distinct add-ons the visitor ticked (base excluded)
 * @param subtotal   one-time subtotal before any discount
 * @returns the amount to take off (0 for no discount)
 */
export function bundleDiscount(addOnCount: number, subtotal: number): number {
  // TODO(owner): decide the bundle rule. Returning 0 means no discount.
  void addOnCount;
  void subtotal;
  return 0;
}

/**
 * Prices a selection from the catalogue. Unknown add-ons are ignored and
 * quantities are clamped, so this is safe to run on anything a browser sends.
 */
export function computeEstimate(serviceSlug: string, selection: Selection, currency: Currency): Estimate | null {
  const service = getCatalogService(serviceSlug);
  if (!service) return null;

  const { base } = service;
  const lines: EstimateLine[] = [
    { id: base.id, name: base.name, qty: 1, oneTime: base.oneTime[currency], monthly: (base.monthly ?? zero)[currency] },
  ];

  for (const addOn of service.addOns) {
    const requested = Math.floor(Number(selection[addOn.id]) || 0);
    if (requested < 1) continue;
    const qty = addOn.perUnit ? Math.min(requested, addOn.perUnit.max) : 1;
    lines.push({
      id: addOn.id,
      name: addOn.name,
      qty,
      oneTime: addOn.oneTime[currency] * qty,
      monthly: (addOn.monthly ?? zero)[currency] * qty,
    });
  }

  const oneTimeSubtotal = lines.reduce((sum, l) => sum + l.oneTime, 0);
  const discount = Math.max(0, Math.min(bundleDiscount(lines.length - 1, oneTimeSubtotal), oneTimeSubtotal));

  return {
    serviceSlug,
    currency,
    lines,
    oneTimeSubtotal,
    discount,
    oneTimeTotal: oneTimeSubtotal - discount,
    monthlyTotal: lines.reduce((sum, l) => sum + l.monthly, 0),
  };
}

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === 'NGN' ? 'en-NG' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Plain-text summary for the CRM note and emails. */
export function describeEstimate(e: Estimate): string {
  const rows = e.lines.map((l) => {
    const qty = l.qty > 1 ? ` x${l.qty}` : '';
    const monthly = l.monthly ? ` + ${formatMoney(l.monthly, e.currency)}/mo` : '';
    return `- ${l.name}${qty}: ${formatMoney(l.oneTime, e.currency)}${monthly}`;
  });
  if (e.discount) rows.push(`- Bundle discount: -${formatMoney(e.discount, e.currency)}`);
  rows.push(`Estimate: ${formatMoney(e.oneTimeTotal, e.currency)} one-time` + (e.monthlyTotal ? ` + ${formatMoney(e.monthlyTotal, e.currency)}/month` : ''));
  return rows.join('\n');
}
