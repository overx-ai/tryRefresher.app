// Single source of truth for every indexable route.
// Two consumers read it — BaseLayout (canonical, via pathFor) and sitemap.xml.ts —
// so they cannot drift. An unregistered page is invisible to crawlers.
//
// `lastmod` is a claim made to search engines, not a build artefact. Google uses it
// only while it stays accurate, and discounts it once it doesn't, so bump a date
// only when that page's copy actually changed. Never wire it to the build clock:
// nine pages all claiming to change on every deploy is worse than no date at all.
//
// `locale` defaults to 'en'. Every language the app ships has a home page, and the
// homes are true twins: one hreflang group. Articles are native pages, not twins, so
// they stay self-canonical with no hreflang; see CLAUDE.md.
export const LOCALES = {
  en: 'en-US', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL',
  pt: 'pt-BR', ru: 'ru-RU', tr: 'tr-TR', hi: 'hi-IN', ja: 'ja-JP', 'zh-hant': 'zh-Hant-TW',
} as const;
export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_KEYS = Object.keys(LOCALES) as Locale[];
export const NON_DEFAULT_LOCALES = LOCALE_KEYS.filter((l) => l !== DEFAULT_LOCALE);
// Locales with technique pages; technique-strings.ts carries UI strings for these only.
export type ArticleLocale = 'en' | 'de' | 'es' | 'fr' | 'pt' | 'ru' | 'it' | 'tr' | 'nl' | 'zh-hant' | 'ja' | 'hi';

export interface SitePage { slug: string; lastmod: string; locale?: Locale }

// Homes whose copy changed after the shared launch date (a first article joined their reading list).
const HOME_LASTMOD: Partial<Record<Locale, string>> = { fr: '2026-12-02', pt: '2026-12-02', ru: '2026-12-02', it: '2026-12-02', tr: '2026-12-02', nl: '2026-12-02', 'zh-hant': '2026-12-02', ja: '2026-12-02', hi: '2026-12-02' };

export const SITE_PAGES = [
  { slug: '',                       lastmod: '2026-12-02' },
  ...NON_DEFAULT_LOCALES.map((locale) => ({ slug: '' as const, lastmod: HOME_LASTMOD[locale] ?? '2026-11-29', locale })),
  { slug: 'techniques',             lastmod: '2026-12-28' },
  { slug: 'support',                lastmod: '2026-09-02' },
  { slug: 'privacy',                lastmod: '2026-12-27' },
  { slug: 'delete-account',         lastmod: '2026-12-24' },
  { slug: 'terms',                  lastmod: '2026-09-03' },
  { slug: 'press',                  lastmod: '2026-10-19' },
  { slug: 'community',              lastmod: '2026-10-19' },
  { slug: 'box-breathing-app',      lastmod: '2026-12-28' },
  { slug: 'coherent-breathing-app', lastmod: '2026-12-22' },
  { slug: 'hrv-breathing-app',      lastmod: '2026-11-16' },
  { slug: '4-7-8-breathing-app',    lastmod: '2026-12-14' },
  { slug: 'ice-and-fire-power-breathing-app',  lastmod: '2026-11-24' },
  { slug: 'resonance-frequency-breathing', lastmod: '2026-11-23' },
  { slug: 'paced-breathing',        lastmod: '2026-12-07' },
  { slug: 'apple-watch-breathing-heart-rate', lastmod: '2026-11-16' },
  { slug: '5-minute-box-breathing', lastmod: '2026-12-28' },
  { slug: '4-7-8-breathing-for-sleep', lastmod: '2026-11-18' },
  { slug: '4-2-6-2-breathing', lastmod: '2026-12-14' },
  { slug: 'box-breathing-vs-4-7-8', lastmod: '2026-12-28' },
  { slug: 'custom-breathing-pattern-app', lastmod: '2026-12-14' },
  { slug: 'how-long-to-do-box-breathing', lastmod: '2026-12-28' },
  { slug: 'kohaerentes-atmen',      lastmod: '2026-12-02', locale: 'de' },
  { slug: 'box-atmung-app',         lastmod: '2026-12-02', locale: 'de' },
  { slug: 'resonanzatmung',         lastmod: '2026-11-23', locale: 'de' },
  { slug: 'respiracion-coherente',  lastmod: '2026-12-02', locale: 'es' },
  { slug: 'respiracion-cuadrada',   lastmod: '2026-11-02', locale: 'es' },
  { slug: 'coherence-cardiaque-exercice', lastmod: '2026-12-02', locale: 'fr' },
  { slug: 'coerencia-cardiaca',     lastmod: '2026-12-02', locale: 'pt' },
  { slug: 'kogerentnoe-dyhanie',    lastmod: '2026-12-02', locale: 'ru' },
  { slug: 'coerenza-cardiaca-esercizi', lastmod: '2026-12-02', locale: 'it' },
  { slug: 'koherent-nefes',         lastmod: '2026-12-02', locale: 'tr' },
  { slug: 'hartcoherentie-ademhaling', lastmod: '2026-12-02', locale: 'nl' },
  { slug: 'xiezhenshi-huxi',        lastmod: '2026-12-02', locale: 'zh-hant' },
  { slug: 'coherence-kokyuho',      lastmod: '2026-12-02', locale: 'ja' },
  { slug: 'coherent-breathing-kaise-kare', lastmod: '2026-12-02', locale: 'hi' },
] as const satisfies readonly SitePage[];

export type Slug = (typeof SITE_PAGES)[number]['slug'];

export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano', nl: 'Nederlands',
  pt: 'Português', ru: 'Русский', tr: 'Türkçe', hi: 'हिन्दी', ja: '日本語', 'zh-hant': '繁體中文',
};

// hreflang wants a language (plus script where it matters), not our storefront region.
export const hreflangOf = (l: Locale) => (l === 'zh-hant' ? 'zh-Hant' : LOCALES[l].split('-')[0]);

// The home pages are the one hreflang group: every home lists all twelve plus x-default.
export const homeAlternates = (site: string) => [
  ...LOCALE_KEYS.map((l) => ({ hreflang: hreflangOf(l), href: `${site}${pathFor('', l)}` })),
  { hreflang: 'x-default', href: `${site}/` },
];

// One topic, written natively per locale. Each page links to the others as related
// reading in another language. They are separate self-canonical articles, so this is
// never an hreflang group; it exists to give the non-English pages inbound links from en.
export const TOPIC_PEERS: Partial<Record<Locale, { slug: Slug; title: string }>>[] = [
  {
    en: { slug: 'coherent-breathing-app', title: 'Coherent breathing app' },
    de: { slug: 'kohaerentes-atmen', title: 'Kohärentes Atmen' },
    es: { slug: 'respiracion-coherente', title: 'Respiración coherente' },
    fr: { slug: 'coherence-cardiaque-exercice', title: 'Exercice de cohérence cardiaque' },
    pt: { slug: 'coerencia-cardiaca', title: 'Coerência cardíaca' },
    ru: { slug: 'kogerentnoe-dyhanie', title: 'Когерентное дыхание' },
    it: { slug: 'coerenza-cardiaca-esercizi', title: 'Esercizi di coerenza cardiaca' },
    tr: { slug: 'koherent-nefes', title: 'Koherent nefes nasıl yapılır' },
    nl: { slug: 'hartcoherentie-ademhaling', title: 'Hartcoherentie-ademhaling' },
    'zh-hant': { slug: 'xiezhenshi-huxi', title: '諧振式呼吸' },
    ja: { slug: 'coherence-kokyuho', title: 'コヒーレンス呼吸法のやり方' },
    hi: { slug: 'coherent-breathing-kaise-kare', title: 'Coherent breathing कैसे करें' },
  },
  {
    en: { slug: 'box-breathing-app', title: 'Box breathing app' },
    de: { slug: 'box-atmung-app', title: 'Box-Atmung App' },
    es: { slug: 'respiracion-cuadrada', title: 'Respiración cuadrada' },
  },
  {
    en: { slug: 'resonance-frequency-breathing', title: 'Resonance frequency breathing' },
    de: { slug: 'resonanzatmung', title: 'Resonanzatmung' },
  },
];

// Absolute origin without a trailing slash, from astro.config's `site`.
export const siteOrigin = (site: URL | undefined) => (site?.toString() ?? 'https://tryrefresher.app').replace(/\/$/, '');

export const pathFor = (slug: string, locale: Locale = DEFAULT_LOCALE) => {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return slug ? `${prefix}/${slug}` : prefix || '/';
};

// Fails the build when a page or a sibling link points at a slug that has no
// entry in that locale, which would otherwise ship a 404 or a wrong canonical.
const registeredEntry = (slug: string, locale: Locale): SitePage => {
  const pages: readonly SitePage[] = SITE_PAGES;
  const entry = pages.find((e) => e.slug === slug && (e.locale ?? DEFAULT_LOCALE) === locale);
  if (!entry) throw new Error(`No SITE_PAGES entry for slug "${slug}" in locale "${locale}"`);
  return entry;
};

export const registeredPath = (slug: string, locale: Locale) => {
  registeredEntry(slug, locale);
  return pathFor(slug, locale);
};

export const registeredLastmod = (slug: string, locale: Locale) => registeredEntry(slug, locale).lastmod;

export const topicPeers = (slug: string, locale: Locale) => {
  const group = TOPIC_PEERS.find((g) => g[locale]?.slug === slug) ?? {};
  return (Object.entries(group) as [Locale, { slug: Slug; title: string }][])
    .filter(([l]) => l !== locale)
    .map(([l, peer]) => ({ ...peer, locale: l, href: registeredPath(peer.slug, l) }));
};
