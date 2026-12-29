import { PackageBuilder } from '@/components/builder/PackageBuilder';
import { SoftwareTiers } from '@/components/pricing/SoftwareTiers';
import { PaymentTerms } from '@/components/pricing/PaymentTerms';
import { PricingFaq } from '@/components/pricing/PricingFaq';
import { catalog } from '@/data/catalog';
import { DEFAULT_OG_IMAGE } from '@/lib/site';
import { PRICE_CURRENCIES } from '@/lib/currency/config';

const description =
  `Start from a base website, AI receptionist, automation or AI video package and add only the parts you need. Live estimates in ${PRICE_CURRENCIES}.`;

export const metadata = {
  title: 'Build a package | Bold Ideas pricing',
  description,
  alternates: { canonical: '/pricing' },
  openGraph: { title: 'Bold Ideas pricing: build your package', description, url: 'https://getboldideas.com/pricing', siteName: 'Bold Ideas', type: 'website', images: [DEFAULT_OG_IMAGE] },
};

// Older links used the service page slugs; map them onto the builder's.
const aliases: Record<string, string> = { 'ai-agents': 'ai-receptionist', 'workflow-automation': 'automation' };

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const requested = service ? aliases[service] ?? service : undefined;
  const initialSlug = catalog.some((s) => s.slug === requested) ? requested : 'websites';

  return (
    <>
      <section className="sheet-grid border-b-2 border-brand-navy">
        <div className="mx-auto max-w-[1320px] px-5 pb-14 pt-8 md:px-8 md:pb-20 md:pt-10">
          <PackageBuilder
            key={initialSlug}
            initialSlug={initialSlug}
            lead={
              <>
                <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.025em] text-brand-navy md:text-6xl">
                  Build your package
                </h1>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink md:text-lg">
                  Pick a service, tick the parts you need and watch the price update. Send it to us and we reply with a
                  confirmed quote within one working day.
                </p>
              </>
            }
          />
        </div>
      </section>
      <SoftwareTiers />
      <PaymentTerms />
      <PricingFaq />
    </>
  );
}
