import Link from 'next/link';
import { HeroDrawing } from './HeroDrawing';
import { Magnetic } from '@/components/motion/Magnetic';
import { PRICE_CURRENCIES } from '@/lib/currency/config';

const facts = ['Senior people on every project', `Prices published in ${PRICE_CURRENCIES}`, 'Support that continues after launch'];

/** First viewport: who we are and what we do, with the mascot and its orbit of services beside it. */
export function HomeHero() {
  return (
    <section className="sheet-grid overflow-x-clip border-b-2 border-brand-navy">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 pb-14 pt-10 md:px-8 md:pb-20 md:pt-14 lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)] lg:gap-14">
        <div>
          <h1 className="font-display max-w-[16ch] text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.025em] text-brand-navy text-balance sm:text-[3.4rem] xl:text-[4rem]">
            Technology that fits your business.{' '}
            <span className="bg-brand-gold px-1.5 [box-decoration-break:clone]">Not the other way round.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink md:text-xl">
            Bold Ideas is the website and AI partner for small businesses and institutions. We design, build and run what
            your business needs, then stay on to keep it working and growing.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="block">
              <Link href="/book" className="block bg-brand-navy px-6 py-4 text-center font-bold text-paper transition-colors hover:bg-ink">
                Book a free call
              </Link>
            </Magnetic>
            <Magnetic className="block">
              <Link
                href="/pricing"
                className="block border-2 border-brand-navy px-6 py-3.5 text-center font-bold text-brand-navy transition-colors hover:bg-brand-navy/5"
              >
                See what it costs
              </Link>
            </Magnetic>
          </div>

          <ul className="mt-10 grid gap-x-6 gap-y-2 border-t-2 border-brand-navy pt-5 text-sm text-ink sm:grid-cols-3">
            {facts.map((f) => (
              <li key={f} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 bg-brand-gold" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <HeroDrawing />
      </div>
    </section>
  );
}
