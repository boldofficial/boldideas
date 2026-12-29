'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import type { Currency } from '@/data/catalog';
import { allowedCurrency } from '@/lib/currency/config';

interface CurrencyState {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const CurrencyContext = createContext<CurrencyState | null>(null);

export function CurrencyProvider({ initial, children }: { initial: Currency; children: React.ReactNode }) {
  const [currency, setState] = useState<Currency>(allowedCurrency(initial));

  const setCurrency = useCallback((requested: Currency) => {
    const c = allowedCurrency(requested);
    setState(c);
    // One year; read on the server so the next page renders in this currency.
    document.cookie = `bi_currency=${c}; path=/; max-age=31536000; samesite=lax`;
  }, []);

  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyState {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}
