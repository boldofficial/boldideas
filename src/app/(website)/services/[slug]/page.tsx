import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePillars } from "@/data/services";
import { PackageBuilder } from "@/components/builder/PackageBuilder";
import { ServiceSpec } from "@/components/services/ServiceSpec";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { ClosingCall } from "@/components/home/ClosingCall";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { PRICE_CURRENCIES } from "@/lib/currency/config";

const baseUrl = "https://getboldideas.com";

export function generateStaticParams() {
  return servicePillars.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePillars.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };

  const title = `${service.title} | Bold Ideas`;
  const description = `${service.intro} Base package plus clearly priced add-ons, in ${PRICE_CURRENCIES}.`;
  return {
    title,
    description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title, description, url: `${baseUrl}/services/${slug}`, siteName: "Bold Ideas", type: "website", images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicePillars.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@id": `${baseUrl}/#organization` },
    url: `${baseUrl}/services/${slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <section className="sheet-grid border-b-2 border-brand-navy">
        <div className="mx-auto max-w-[1320px] px-5 pb-14 pt-8 md:px-8 md:pb-20 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink-soft">
            <Link href="/services" className="underline hover:text-brand-navy">Services</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-brand-navy">{service.shortTitle}</span>
          </nav>
          <PackageBuilder
            initialSlug={service.catalogSlug}
            showTabs={false}
            lead={
              <>
                <h1 className="font-display max-w-[18ch] text-5xl font-extrabold leading-[0.98] tracking-[-0.025em] text-brand-navy md:text-6xl">
                  {service.subtitle}
                </h1>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink md:text-lg">{service.intro}</p>
              </>
            }
          />
        </div>
      </section>
      <ServiceSpec service={service} />
      <ServiceFaq title={`${service.shortTitle}: common questions`} faq={service.faq} />
      <ClosingCall />
    </>
  );
}
