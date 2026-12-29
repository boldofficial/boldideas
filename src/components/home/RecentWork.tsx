import Image from 'next/image';
import Link from 'next/link';
import { RevealWords } from '@/components/motion/RevealWords';
import { ownProducts } from '@/data/products';
import type { WorkProject } from '@/components/work/ProjectCard';

interface Card {
  key: string;
  title: string;
  label: string;
  text: string;
  image: string | null;
  href: string;
  external?: boolean;
}

function fromProjects(projects: WorkProject[]): Card[] {
  return projects.slice(0, 3).map((p) => ({
    key: p.id,
    title: p.title,
    label: p.tags?.slice(0, 2).join(' · ') || 'Case study',
    text: p.result,
    image: p.imageUrl,
    href: '/projects',
  }));
}

// Shown when no case study loads: the products we run ourselves are proof that never depends on the database.
const productCards: Card[] = ownProducts.map((p) => ({
  key: p.name,
  title: p.name,
  label: 'Our own product',
  text: p.summary,
  image: p.image,
  href: p.url,
  external: true,
}));

/** Proof on the home page: up to three published case studies, linking to the Work page. */
export function RecentWork({ projects }: { projects: WorkProject[] }) {
  const cards = projects.length > 0 ? fromProjects(projects) : productCards;

  return (
    <section className="mx-auto max-w-[1320px] px-5 pt-16 md:px-8 md:pt-24">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-brand-navy md:text-4xl">
          <RevealWords text={projects.length > 0 ? 'Work we have delivered' : 'Software we build and run'} />
        </h2>
        <Link href="/projects" className="shrink-0 text-sm font-semibold text-brand-navy underline">
          See all work
        </Link>
      </div>

      <ul className={`mt-8 grid gap-6 ${cards.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {cards.map((card) => (
          <li key={card.key}>
            <Link
              href={card.href}
              {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex h-full flex-col border-2 border-brand-navy bg-white transition-colors hover:bg-paper-deep"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-brand-navy bg-brand-navy">
                {card.image && (
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{card.label}</span>
                <span className="font-display mt-2 text-xl font-extrabold leading-tight text-brand-navy">{card.title}</span>
                <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink">{card.text}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
