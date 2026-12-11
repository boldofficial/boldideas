import { CurrencyProvider } from "@/components/site/CurrencyProvider";
import { getInitialCurrency } from "@/lib/currency/server";

export default async function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The blog renders the site header, whose currency switch needs this provider.
  const currency = await getInitialCurrency();

  return (
    <CurrencyProvider initial={currency}>
      <div className="public-page">{children}</div>
    </CurrencyProvider>
  );
}
