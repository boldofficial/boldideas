import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { ownProducts } from '@/data/products';
import { RevealWords } from '@/components/motion/RevealWords';

/** Products Bold Ideas owns and runs, shown below the client case studies. */
export function OwnProducts() {
  return (
    <section className="border-t-2 border-brand-navy bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-8 md:py-20">
        <h2 className="font-display max-w-[20ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl">
          <RevealWords text="Products we build and run ourselves" />
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink">
          Running our own software every day is how we know what it takes to keep a system working long after launch.
        </p>

        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {ownProducts.map((p) => (
            <li key={p.name} className="flex flex-col border-2 border-brand-navy bg-paper">
              <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-brand-navy bg-brand-navy">
                <Image
                  src={p.image}
                  alt={`The ${p.name} home page`}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-display text-3xl font-extrabold text-brand-navy">{p.name}</h3>
                <p className="mt-2 font-semibold text-brand-navy">{p.summary}</p>
                <p className="mt-3 flex-1 leading-relaxed text-ink">{p.detail}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 self-start font-bold text-brand-navy underline-offset-4 hover:underline"
                >
                  Visit {p.domain} <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
