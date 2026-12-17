import { RevealWords } from '@/components/motion/RevealWords';
import Link from 'next/link';
import { Magnetic } from '@/components/motion/Magnetic';
import { WHATSAPP_GREETING, whatsappUrl } from '@/lib/contact-channels';

/** The page's close: one decision, two ways to make it. */
export function ClosingCall() {
  const whatsapp = whatsappUrl(WHATSAPP_GREETING);
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
      <div className="grid gap-8 border-2 border-brand-navy bg-white p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-12">
        <div>
          <h2 className="font-display max-w-[22ch] text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] text-brand-navy md:text-5xl">
            <RevealWords text="Not sure which parts you need?" />
          </h2>
          <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
            Book a free 30-minute strategy call. We will look at how your business runs and suggest a parts list, with prices,
            before you spend anything.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Magnetic className="block">
            <Link href="/book" className="block bg-brand-navy px-6 py-4 text-center font-bold text-paper transition-colors hover:bg-ink">
              Book a free call
            </Link>
          </Magnetic>
          <Link href="/pricing" className="border-2 border-brand-navy px-6 py-3.5 text-center font-bold text-brand-navy transition-colors hover:bg-brand-navy/5">
            Build a package
          </Link>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="py-1 text-center text-sm font-semibold text-brand-navy underline hover:text-ink">
              Or message us on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
