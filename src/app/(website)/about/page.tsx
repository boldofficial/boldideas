import { RevealWords } from '@/components/motion/RevealWords';
import type { Metadata } from "next";
import { process, faq } from "@/components/about/aboutContent";
import { TailoredSection } from "@/components/home/TailoredSection";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { ClosingCall } from "@/components/home/ClosingCall";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

const description =
  "Bold Ideas is a technology and AI studio. We build websites, AI receptionists, automation, software and AI video, tailored to how each business works.";

export const metadata: Metadata = {
  title: "About | Bold Ideas",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Bold Ideas", description, url: "https://getboldideas.com/about", siteName: "Bold Ideas", type: "website", images: [DEFAULT_OG_IMAGE] },
};

export default function AboutPage() {
  return (
    <>
      <section className="sheet-grid border-b-2 border-brand-navy">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <h1 className="font-display max-w-[17ch] text-5xl font-extrabold leading-[0.98] tracking-[-0.025em] text-brand-navy md:text-7xl">
            Technology that makes a business easier to choose and easier to run
          </h1>
          <div className="space-y-4 text-lg leading-relaxed text-ink">
            <p>
              Bold Ideas started from a simple observation: many good businesses have websites and follow-up systems that do
              not reflect the quality of their work.
            </p>
            <p>
              We close that gap with practical technology built around how each business runs, with prices you can see up front.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl"><RevealWords text="How a project runs" /></h2>
        <ol className="mt-10 grid gap-px border-2 border-brand-navy bg-brand-navy md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title} className="bg-white p-6">
              <span className="font-part inline-flex size-9 items-center justify-center rounded-full bg-brand-gold text-xs text-brand-navy">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-navy">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <TailoredSection />
      <ServiceFaq title="About working with us" faq={faq} />
      <ClosingCall />
    </>
  );
}
