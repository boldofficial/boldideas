import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { CurrencyProvider } from "@/components/site/CurrencyProvider";
import { getInitialCurrency } from "@/lib/currency/server";

export default async function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currency = await getInitialCurrency();

  return (
    <CurrencyProvider initial={currency}>
      <div className="public-page relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ChatWidget />
      </div>
    </CurrencyProvider>
  );
}
