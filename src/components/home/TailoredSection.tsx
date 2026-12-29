import { RevealWords } from '@/components/motion/RevealWords';

const steps = [
  {
    title: 'We map how you work',
    text: 'A short call about your customers, your tools and the jobs that eat your week. No templates picked yet.',
  },
  {
    title: 'You get a priced parts list',
    text: 'We confirm the base and the add-ons that earn their place, with a fixed price for each. Nothing you will not use.',
  },
  {
    title: 'We build, launch and tune',
    text: 'You see progress every week. After launch we adjust to how real customers use it, then hand over clear documentation.',
  },
];

/** Positioning: tailored over templated, shown as the order the work happens in. */
export function TailoredSection() {
  return (
    <section className="bg-brand-navy text-paper">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] md:text-5xl">
            <RevealWords text="Made to fit your business" />
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-paper/80">
            We start from how your business works and add only what solves a real
            problem in it. Senior work, at a price you can see before you commit.
          </p>
        </div>

        <ol className="border-t-2 border-paper/70">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-paper/25 py-6">
              <span className="font-part inline-flex size-9 items-center justify-center rounded-full bg-brand-gold text-xs text-brand-navy">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-paper/75">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
