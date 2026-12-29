import type { Metadata } from "next";
import { getPublishedPosts } from "@/actions/blog";
import { HomeHero } from "@/components/home/HomeHero";
import { ServiceTicker } from "@/components/home/ServiceTicker";
import { OutcomeIndex } from "@/components/home/OutcomeIndex";
import { PromisesSection } from "@/components/home/PromisesSection";
import { AudienceSection } from "@/components/home/AudienceSection";
import { PriceStrip } from "@/components/home/PriceStrip";
import { PartnershipSection } from "@/components/home/PartnershipSection";
import { LatestWriting } from "@/components/home/LatestWriting";
import { ClosingCall } from "@/components/home/ClosingCall";
import { RecentWork } from "@/components/home/RecentWork";
import { getProjects } from "@/actions/projects";
import { whatsappDisplay } from "@/lib/contact-channels";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { PRICE_CURRENCIES } from "@/lib/currency/config";

const baseUrl = "https://getboldideas.com";
const description =
  `Bold Ideas is the website and AI partner for small businesses and institutions: websites, AI receptionists, automation, software and AI video, fitted to how you work and supported after launch. Prices published in ${PRICE_CURRENCIES}.`;

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: "Bold Ideas",
    url: baseUrl,
    logo: `${baseUrl}/boldideas_logo.png`,
    description,
    email: "admin@getboldideas.com",
    sameAs: ["https://www.linkedin.com/company/boldideasinnovations"],
    contactPoint: { "@type": "ContactPoint", email: "admin@getboldideas.com", contactType: "sales", availableLanguage: ["English"] },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Bold Ideas",
    description,
    inLanguage: "en",
    publisher: { "@id": `${baseUrl}/#organization` },
  },
];

export const metadata: Metadata = {
  title: "Bold Ideas | Website and AI partner for your business",
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Bold Ideas | Website and AI partner for your business", description, url: baseUrl, siteName: "Bold Ideas", type: "website", images: [DEFAULT_OG_IMAGE] },
};

export default async function Home() {
  const [{ data: allPosts }, { data: projects }] = await Promise.all([getPublishedPosts(), getProjects()]);
  // Add the phone to the Organization data only once a WhatsApp number is configured.
  const telephone = whatsappDisplay();
  const structuredData = jsonLd.map((item) => (telephone && item["@type"] === "Organization" ? { ...item, telephone } : item));
  const latestPosts = (allPosts ?? []).filter((p) => p.status === "published").slice(0, 3);

  return (
    <>
      {structuredData.map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
      <HomeHero />
      <ServiceTicker />
      <OutcomeIndex />
      <PromisesSection />
      <AudienceSection />
      <RecentWork projects={projects ?? []} />
      <PriceStrip />
      <PartnershipSection />
      <LatestWriting posts={latestPosts} />
      <ClosingCall />
    </>
  );
}
