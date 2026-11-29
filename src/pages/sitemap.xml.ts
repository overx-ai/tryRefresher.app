import type { APIRoute } from 'astro';
import { SITE_PAGES, homeAlternates, pathFor, siteOrigin, type SitePage } from '../site-pages';

// Hand-rolled rather than @astrojs/sitemap so the sitemap and the head tags read
// from the same manifest and cannot drift.
//
// No <priority> or <changefreq>: Google ignores both outright. <lastmod> is the
// one hint it acts on, and only while it stays truthful — the dates live in
// src/site-pages.ts and are edited by hand when a page's copy changes.
export const GET: APIRoute = ({ site }) => {
  const origin = siteOrigin(site);
  // Homes are hreflang twins; Google wants the full group, self included, on each.
  const homeLinks = homeAlternates(origin)
    .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('');
  const urls = SITE_PAGES.map(
    ({ slug, lastmod, locale }: SitePage) =>
      `  <url>\n    <loc>${origin}${pathFor(slug, locale)}</loc>\n    <lastmod>${lastmod}</lastmod>${slug === '' ? homeLinks : ''}\n  </url>`
  ).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
