import { ServiceIndex } from "@/components/home/ServiceIndex";
import { TailoredSection } from "@/components/home/TailoredSection";
import { ClosingCall } from "@/components/home/ClosingCall";
import { PRICE_CURRENCIES } from "@/lib/currency/config";

export const metadata = {
  title: "Services | Bold Ideas",
  description:
    `Business websites, AI receptionists, workflow automation, AI video, and software. Each starts from a base package with clearly priced add-ons, in ${PRICE_CURRENCIES}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="sheet-grid border-b-2 border-brand-navy">
        <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-8 md:py-20">
          <h1 className="font-display max-w-[16ch] text-5xl font-extrabold leading-[0.98] tracking-[-0.025em] text-brand-navy md:text-7xl">
            What we build, and what it costs
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink">
            Four services start from a fixed-price base, and software is scoped with you. Open one to see every add-on, or build a package and send it to us
            for a confirmed quote.
          </p>
        </div>
      </section>
      <ServiceIndex showHeading={false} />
      <TailoredSection />
      <ClosingCall />
    </>
  );
}
