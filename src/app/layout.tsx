import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AdminInitCheck from "@/components/auth/AdminInitCheck";
import { PRICE_CURRENCIES } from "@/lib/currency/config";

// next/font downloads these at build time and serves them from this site.
const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://getboldideas.com"),
  title: "Bold Ideas | Websites, AI receptionists, automation and AI video",
  description:
    `A technology and AI studio. Start from a base package and add only what your business needs. Transparent prices in ${PRICE_CURRENCIES}.`,
  // Pages that set their own openGraph keep these defaults; the share image comes from app/opengraph-image.tsx.
  openGraph: { siteName: "Bold Ideas", type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrains.variable}`}>
      <body className="antialiased text-slate-800">
        <noscript>
          <style>{`.reveal-words .reveal-word > span { transform: none !important; }`}</style>
        </noscript>
        {children}
        <AdminInitCheck />
      </body>
    </html>
  );
}
