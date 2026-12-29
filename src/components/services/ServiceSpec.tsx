import { RevealWords } from '@/components/motion/RevealWords';
import type { ServicePillar } from '@/data/services';

/** What the service does, who it suits and what changes: one sheet, three blocks. */
export function ServiceSpec({ service }: { service: ServicePillar }) {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl">
            <RevealWords text="What we build" />
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink">{service.description}</p>
        </div>
        <dl className="border-t-2 border-brand-navy">
          {service.coreFeatures.map((f) => (
            <div key={f.title} className="grid gap-2 border-b border-rule py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
              <dt className="font-display text-xl font-bold text-brand-navy">{f.title}</dt>
              <dd className="leading-relaxed text-ink">{f.description}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 grid gap-px border-2 border-brand-navy bg-brand-navy md:grid-cols-2">
        {[
          { title: 'A good fit if you are', items: service.whoItIsFor },
          { title: 'What changes for you', items: service.benefits },
        ].map((block) => (
          <div key={block.title} className="bg-white p-6 md:p-10">
            <h3 className="font-display text-2xl font-bold text-brand-navy">{block.title}</h3>
            <ul className="mt-5 border-t border-rule">
              {block.items.map((item) => (
                <li key={item} className="flex gap-3 border-b border-rule py-3 text-ink">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-brand-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
