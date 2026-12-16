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

const baseUrl = "https://getboldideas.com";
const description =
  "Bold Ideas is the website and AI partner for small businesses and institutions: websites, AI receptionists, automation, software and AI video, fitted to how you work and supported after launch. Prices published in Naira and US dollars.";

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

export const metadata = {
  title: "Bold Ideas | Website and AI partner for your business",
  description,
};

export default async function Home() {
  const { data: allPosts } = await getPublishedPosts();
  const latestPosts = (allPosts ?? []).filter((p) => p.status === "published").slice(0, 3);

  return (
    <>
      {jsonLd.map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
      <HomeHero />
      <ServiceTicker />
      <OutcomeIndex />
      <PromisesSection />
      <AudienceSection />
      <PriceStrip />
      <PartnershipSection />
      <LatestWriting posts={latestPosts} />
      <ClosingCall />
    </>
  );
}
