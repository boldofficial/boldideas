import { RevealWords } from '@/components/motion/RevealWords';
import Link from 'next/link';

interface Post {
  slug: string;
  title: string;
  excerpt: string | null;
  publishedAt: Date | null;
  createdAt: Date | null;
}

/** Recent articles as a plain index. Renders nothing until something is published. */
export function LatestWriting({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1320px] px-5 pt-16 md:px-8 md:pt-24">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-brand-navy md:text-4xl"><RevealWords text="From the blog" /></h2>
        <Link href="/blog" className="text-sm font-semibold text-brand-navy underline">All articles</Link>
      </div>
      <ul className="mt-8 border-t-2 border-brand-navy">
        {posts.map((p) => {
          const date = p.publishedAt ?? p.createdAt;
          return (
            <li key={p.slug} className="border-b border-rule">
              <Link href={`/blog/${p.slug}`} className="grid gap-1 py-5 hover:bg-white md:grid-cols-[minmax(0,1fr)_10rem] md:px-3">
                <span>
                  <span className="block text-lg font-bold text-brand-navy">{p.title}</span>
                  {p.excerpt && <span className="mt-1 block max-w-[70ch] text-sm text-ink-soft">{p.excerpt}</span>}
                </span>
                {date && (
                  <time dateTime={new Date(date).toISOString()} className="text-sm text-ink-soft md:text-right">
                    {new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </time>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
