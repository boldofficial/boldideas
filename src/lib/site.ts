/** The public address search engines and link previews should use, whatever host served the request. */
export const SITE_URL = 'https://getboldideas.com';
export const SITE_NAME = 'Bold Ideas';

/**
 * The site-wide share card (app/opengraph-image.tsx). A page that sets its own
 * `openGraph` replaces the inherited one entirely, image included, so list this in it.
 */
export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Bold Ideas: websites, AI receptionists, automation and AI video for your business',
};
