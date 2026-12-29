import type { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/actions/blog';
import { servicePillars } from '@/data/services';
import { SITE_URL } from '@/lib/site';

// Rebuild hourly so new blog posts appear without a deploy.
export const revalidate = 3600;

const staticPages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pricing', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/projects', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/book', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  const services: MetadataRoute.Sitemap = servicePillars.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // If the database is unreachable the sitemap still lists every static page.
  const { data } = await getPublishedPosts();
  const posts: MetadataRoute.Sitemap = (data ?? []).map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt ?? post.createdAt ?? undefined,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...pages, ...services, ...posts];
}
