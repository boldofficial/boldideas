import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface WorkProject {
  id: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  tags: string[] | null;
  imageUrl: string | null;
}

/** One case study: picture on the left, problem → build → outcome on the right. */
export function ProjectCard({ project, index }: { project: WorkProject; index: number }) {
  const number = String(index + 1).padStart(2, '0');
  const rows = [
    { label: 'The problem', text: project.problem },
    { label: 'What we built', text: project.solution },
    { label: 'What changed', text: project.result, strong: true },
  ];

  return (
    <article className="grid border-2 border-brand-navy bg-white md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative min-h-56 overflow-hidden border-b-2 border-brand-navy bg-brand-navy md:border-b-0 md:border-r-2">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt=""
            fill
            unoptimized
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-left-top"
          />
        ) : (
          <span className="font-display absolute bottom-4 left-6 text-8xl font-extrabold text-brand-gold" aria-hidden="true">
            {number}
          </span>
        )}
        <span className="font-part absolute left-4 top-4 bg-brand-gold px-2 py-1 text-xs text-brand-navy">No. {number}</span>
      </div>

      <div className="p-6 md:p-10">
        {project.tags && project.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Services used">
            {project.tags.map((tag) => (
              <li key={tag} className="border border-brand-navy/40 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-[-0.015em] text-brand-navy md:text-4xl">
          {project.title}
        </h2>

        <dl className="mt-6 divide-y-2 divide-rule border-y-2 border-rule">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
              <dt className="font-part pt-0.5 text-xs uppercase text-ink-soft">{row.label}</dt>
              <dd className={row.strong ? 'font-semibold leading-relaxed text-brand-navy' : 'leading-relaxed text-ink'}>{row.text}</dd>
            </div>
          ))}
        </dl>

        <Link
          href="/book"
          className="mt-6 inline-flex items-center gap-2 font-bold text-brand-navy underline-offset-4 hover:underline"
        >
          Talk to us about a similar project <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
