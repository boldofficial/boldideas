import { RevealWords } from '@/components/motion/RevealWords';
import { PRICE_CURRENCIES } from '@/lib/currency/config';

const promises = [
  {
    title: 'Built to fit',
    text: 'We start from how your business runs: your customers, your team and the tools you already have. No template is picked before we understand the job.',
  },
  {
    title: 'Senior quality',
    text: 'Experienced people plan, build and launch your project, and the same people stay on to support it.',
  },
  {
    title: 'Fair, visible prices',
    text: `Every base package and add-on has a published price in ${PRICE_CURRENCIES}, so you know the cost before the first call.`,
  },
];

/** Why Bold Ideas: the three things the studio holds itself to. */
export function PromisesSection() {
  return (
    <section className="bg-brand-navy text-paper">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display max-w-[20ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-balance md:text-5xl">
          <RevealWords text="What you can expect from us" />
        </h2>
        <div className="mt-12 grid gap-10 border-t-2 border-paper/70 pt-8 md:grid-cols-3 md:gap-12">
          {promises.map((p) => (
            <div key={p.title}>
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <span aria-hidden="true" className="size-2.5 shrink-0 bg-brand-gold" />
                {p.title}
              </h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-paper/80">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
