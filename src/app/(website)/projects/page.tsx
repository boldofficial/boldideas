import type { Metadata } from 'next';
import Link from 'next/link';
import { getProjects } from '@/actions/projects';
import { ProjectCard } from '@/components/work/ProjectCard';
import { ClosingCall } from '@/components/home/ClosingCall';
import { Magnetic } from '@/components/motion/Magnetic';
import { OwnProducts } from '@/components/work/OwnProducts';
import { DEFAULT_OG_IMAGE } from '@/lib/site';

const description =
  'Case studies of websites, AI receptionists, automation and software built by Bold Ideas: the problem each client had, what we built and what changed.';

export const metadata: Metadata = {
  title: 'Work | Bold Ideas',
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Work by Bold Ideas', description, url: 'https://getboldideas.com/projects', siteName: 'Bold Ideas', type: 'website', images: [DEFAULT_OG_IMAGE] },
};

export default async function WorkPage() {
  const { success, data } = await getProjects();
  const projects = data ?? [];
  // A failed query is not the same as having no case studies; say which one it is.
  const loadFailed = !success;

  return (
    <>
      <section className="sheet-grid border-b-2 border-brand-navy">
        <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-8 md:py-20">
          <h1 className="font-display max-w-[14ch] text-5xl font-extrabold leading-[0.98] tracking-[-0.025em] text-brand-navy md:text-7xl">
            Work we have delivered
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink">
            Each case study covers the problem a client brought to us, what we built for them, and what changed afterwards.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-14 md:px-8 md:py-20">
        {projects.length > 0 ? (
          <ol className="space-y-10">
            {projects.map((project, i) => (
              <li key={project.id}>
                <ProjectCard project={project} index={i} />
              </li>
            ))}
          </ol>
        ) : (
          <div className="max-w-3xl border-2 border-dashed border-brand-navy/50 bg-white p-8 md:p-12">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-brand-navy md:text-4xl">
              {loadFailed ? 'Our case studies did not load' : 'Case studies are on their way'}
            </h2>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink">
              {loadFailed
                ? 'Something went wrong on our side. Please refresh the page in a minute, or book a call and we will walk you through work similar to what you need.'
                : 'They will appear here as we publish them. Until then, book a call and we will walk you through work similar to what you need.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/book" className="block bg-brand-navy px-6 py-3.5 font-bold text-paper transition-colors hover:bg-ink">
                  Book a free call
                </Link>
              </Magnetic>
              <Link
                href="/pricing"
                className="border-2 border-brand-navy px-6 py-3 font-bold text-brand-navy transition-colors hover:bg-brand-navy hover:text-paper"
              >
                See what it costs
              </Link>
            </div>
          </div>
        )}
      </section>

      <OwnProducts />
      {projects.length > 0 && <ClosingCall />}
    </>
  );
}
