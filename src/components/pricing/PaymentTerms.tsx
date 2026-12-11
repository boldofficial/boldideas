import { RevealWords } from '@/components/motion/RevealWords';

const schedule = [
  ['Websites', '60% upfront, 40% before launch'],
  ['Software', '50% upfront, 30% at a milestone, 20% at handover'],
  ['AI video and content', '70% upfront, 30% before final delivery'],
  ['Automation', '60% upfront, 40% after acceptance testing'],
  ['AI receptionist', 'Setup and first month upfront'],
  ['Monthly plans', 'Paid in advance each month'],
];

const terms = [
  'Hosting, domains, usage fees and third-party subscriptions are listed separately on your quote.',
  'Timelines are estimates. They depend on approved requirements, quick feedback and the materials you supply.',
  'Work beyond the agreed scope is quoted separately. Support after launch covers defects, not new features.',
  'Custom work becomes yours after full payment, subject to third-party licences.',
  'Any applicable taxes are shown on your final quotation.',
];

/** How payment works, from the catalogue's project terms. */
export function PaymentTerms() {
  return (
    <section className="sheet-grid border-y-2 border-brand-navy">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-brand-navy md:text-4xl"><RevealWords text="How payment works" /></h2>
          <dl className="mt-8 border-t-2 border-brand-navy bg-white">
            {schedule.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] border-b border-rule">
                <dt className="border-r border-rule px-4 py-3 font-semibold text-brand-navy">{k}</dt>
                <dd className="px-4 py-3 text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-brand-navy md:text-4xl"><RevealWords text="The small print, in plain words" /></h2>
          <ul className="mt-8 border-t-2 border-brand-navy">
            {terms.map((t) => (
              <li key={t} className="flex gap-3 border-b border-rule py-3 text-ink">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-brand-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
