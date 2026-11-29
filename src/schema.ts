import { APP } from './app';
import { embedUrl, posterPath, type Video } from './videos';

const author = { '@type': 'Person', name: APP.developer, url: APP.publisherUrl };
const publisher = { '@type': 'Organization', name: APP.publisher, url: APP.publisherUrl };

// One MobileApplication object for every page that mentions the app, so the
// feature list and author cannot drift between the pillar and the technique pages.
export const appSchema = (site: string) => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: APP.fullName,
  alternateName: ['Refresher', 'Refresher Breathing App'],
  applicationCategory: 'HealthApplication',
  operatingSystem: 'iOS 18.0 or later, watchOS 10.0 or later',
  url: `${site}/`,
  image: `${site}/og-image.jpg`,
  downloadUrl: APP.appStoreUrl,
  installUrl: APP.appStoreUrl,
  sameAs: [APP.appStoreUrl, APP.youtubeUrl],
  identifier: APP.appStoreId,
  author,
  datePublished: '2026-09-01',
  dateModified: '2026-09-02',
  publisher,
  isAccessibleForFree: true,
  featureList: [
    'Box breathing at 4-4-4-4, 4-7-8, coherent breathing at 5.5 breaths per minute, and Ice & Fire Power, rounds of power breaths followed by a breath hold',
    'A pacer timed to the second',
    'Heart rate before and after each session, measured on Apple Watch',
    'A 30-day HRV trend read from Apple Health',
    'HealthKit mindfulness-minute logging and iCloud sync',
    'Apple Watch app, Live Activities, and Home Screen widgets',
    'No ads, no account required',
  ],
});

export const breadcrumb = (
  site: string, name: string, path: string, home = 'Home', homePath = '/', hub?: { name: string; path: string },
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: home, path: homePath }, ...(hub ? [hub] : []), { name, path }]
    .map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${site}${c.path}` })),
});

export const faqSchema = (faqs: { q: string; a: string }[], inLanguage = 'en-US') => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage,
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const videoSchema = (site: string, v: Video) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: v.name,
  description: v.description,
  thumbnailUrl: `${site}${posterPath(v)}`,
  uploadDate: v.uploadDate,
  duration: v.duration,
  embedUrl: embedUrl(v),
  publisher,
});

export const articleSchema = (
  site: string,
  a: { headline: string; description: string; path: string; inLanguage: string; datePublished: string; dateModified: string },
) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.headline,
  description: a.description,
  mainEntityOfPage: `${site}${a.path}`,
  image: `${site}/og-image.jpg`,
  inLanguage: a.inLanguage,
  datePublished: a.datePublished,
  dateModified: a.dateModified,
  author,
  publisher,
});
