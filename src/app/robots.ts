import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Signed-in areas, payment pages and APIs have nothing for search engines.
      disallow: ['/admin', '/admin-setup', '/staff', '/client', '/api/', '/pay/', '/purchase/', '/signin', '/signup', '/forgot-password', '/reset-password'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
