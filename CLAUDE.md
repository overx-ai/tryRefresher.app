# refresher (tryRefresher.app)

Marketing site for **Refresher: Breathing & HRV** (`ai.overx.refresher`, App Store
`6759679041`). Astro 4, static output, no client JavaScript, deployed on Vercel.

The app source lives at `../../0E-extensions/JustBreathe` — that repo is the source of
truth for copy, colours and claims.

## Tech Stack
- Astro 4, `output: 'static'`, `trailingSlash: 'never'`. **One dependency: `astro`.**
- **Zero client JavaScript.** No exceptions currently. Theme switching is pure CSS; the language
  switcher is a `<details>` disclosure.
- **Video is click-to-play, nothing from YouTube before the click.** `VideoEmbed.astro` is a
  `youtube-nocookie.com` iframe whose `srcdoc` holds a self-hosted poster (`public/video/<id>.jpg`,
  a frame of the session, never the channel thumbnail) and a play link. Videos and our own names
  for them live in `src/videos.ts`; a page opts in with the `video` prop on `TechniqueLayout`.
- Deploy: `git push origin master` → Vercel auto-builds. Config is `vercel.json`: redirects,
  the `/r` rewrite, immutable caching on `/_astro` and `/fonts` (font files are not hashed, so a
  replaced font needs a new file name) and the `Speculation-Rules` header.

## Critical Conventions
- **Register every page in `src/site-pages.ts`.** It drives the sitemap and the canonical
  tag. An unregistered page is invisible to crawlers. Each entry carries a `lastmod`:
  **bump it only when that page's copy actually changed.** It is a claim to search engines,
  and Google discounts a `lastmod` it finds unreliable, so a date wired to the build clock
  (nine pages "changing" on every deploy) is worse than no date at all.
- **Canonical URLs are non-trailing** (`/support`, not `/support/`). Never link one.
- **App facts live in `src/app.ts`.** The App Store ID, URLs, and the nine techniques with
  their patterns. Do not hardcode any of them in a page.
- **This repo is now the source of truth for legal copy.** `src/data/{privacy,terms,support}.json`
  began as an extraction from `overx.ai/overx-ai/sites/refresher/src/content/*.ts`, but that link is
  cut as of 2026-09-03: the copy here names `tryrefresher.app` as the canonical host and carries an
  HRV clause the old site does not. **Re-extracting would silently restore the old domain and drop
  the HRV clause.** Edit the JSON here; port changes *to* the old site if it ever needs them.
- **Every app language has a home; articles are native per locale.** The twelve homes
  (`/`, `/de`, `/es`, `/fr`, `/it`, `/nl`, `/pt`, `/ru`, `/tr`, `/hi`, `/ja`, `/zh-hant`) are true
  twins: one hreflang group plus `x-default`, in `<head>` and the sitemap (`homeAlternates` in
  `src/site-pages.ts`). They render `src/views/Home.astro`; copy is `src/i18n/home.ts` (en) and
  `src/i18n/home/{locale}.ts`, each written natively from that market's searches and the app's own
  terms (`Localizable.xcstrings`), never translated. Header, footer and badge strings are
  `src/i18n/chrome.ts`. Articles (the locales in `ArticleLocale`) are written from their own
  keyword research, live at `/{locale}/{slug}`, are self-canonical with **no hreflang**, and use
  `src/layouts/technique-strings.ts`. English technique pages sit under the `/techniques` hub
  (breadcrumb Home > Techniques > page). Legal, support and press stay English-only. Do not add
  an i18n library.

## Copy rules — these are not stylistic, they are the positioning

**`seo/product.md` is the source of truth for every product claim, and `seo/banned.md` for
every forbidden word and claim shape. Read both before touching marketing copy.** The rules
below are the summary, not the authority.

From `JustBreathe/docs/074-positioning-the-instrument.md` and
`docs/specs/052-retire-inventory-claims.md`. Refresher sells an *instrument*, not a practice.

- **Lead with a metric, a technique, or a span of time in the first four words.** Never
  "relax".
- **Banned words: `guided`, `journey`, `daily practice`, `coach`.** "Guided" is a liability —
  to this buyer it means "someone will talk at me first".
- **Never write "improves/optimizes heart rate variability".** `Scripts/audit_medical_claims.py`
  in the app repo enforces a `CAUSAL_HRV` rule. Accurate phrasings: *"paces you at
  approximately 5.5 breaths per minute"*, *"heart rate before and after every session"*.
- **Two minutes, never four.** The promo/screenshot contradiction was resolved to 2 on
  2026-08-28.
- **No prices, no ratings, no download counts. This includes `offers.price` in JSON-LD.** Prices are territory-set; `userRatingCount`
  is 0 in all ten storefronts. Say "7-day free trial" and let the App Store quote the price.
- **No lotus, no candles, no sofas, no closed eyes.** `05_Completion` is excluded from the
  screenshot set on exactly these grounds, and stays excluded until its hero is replaced.
- **No inventory counts.** Not voices, languages, visualizations, badges or soundscapes. Spec
  052 §1b retired the *shape* of the claim, not just the stale number: counting inventory sells
  a relationship with a voice to a buyer who wants a metronome. This includes the technique
  count as a headline. 052 §5: *"'6 techniques' is defensible; '9' is not, for a new reader."*
  The datasheet shows all nine with an **Access** column instead of counting.
- **Never claim a zero-ceremony install.** No "no introduction", "no setup screen", "get started
  in seconds". A new user gets welcome, a terms checkbox, a 5-question quiz with no skip, a mode
  result and a medical disclaimer. Spec 048 removed ceremony from *starting a session*, not from
  first run.
- **HRV is a 30-day trend, never a per-session delta.** The only sanctioned sentence is
  *"see your HRV alongside the days you practise"*.
- **Never write "no trackers".** `/privacy` discloses IDFV, anonymous events to
  `analytics.overx.ai` and an ASA attribution token. Say "no ads, no account". Never "no ad SDKs": the Android app has AppsFlyer (`npm test` checks).
- **Heart rate is measured on Apple Watch.** An iPhone has no sensor, and the in-app switch
  defaults off.
- **No competitor-superiority claims** without a current cited source. The old "no competitor
  reads heart rate live" line is stale.
- **No em dashes in published copy.** The `/seo` rubric scores this under its 35-point
  human-sounding dimension. Periods, commas, or restructure.

## Technique pages
`/box-breathing-app`, `/coherent-breathing-app`, `/hrv-breathing-app`, `/4-7-8-breathing-app`
all render through **`src/layouts/TechniqueLayout.astro`**. A page file is props only: copy,
FAQ, HowTo steps, siblings, sources. Layout, CSS and schema live in the layout; the
`MobileApplication` / `FAQPage` / `BreadcrumbList` objects are in **`src/schema.ts`** and the
homepage uses the same ones. Section, FAQ and access-pill styles are in `global.css`, not in
pages. Siblings are assigned from `seo/clusters.md`. Each page carries one first-person item
from `seo/experience.md` "Decisions per technique" and a sources list that was fetched, not
remembered. New technique page: add the slug to `src/site-pages.ts`, add `page:` on the
technique in `src/app.ts` so the homepage datasheet links to it, run `/seo` on the copy.

## Design
- **Dark and light are both first-class**, selected by `prefers-color-scheme`, no JS.
  `docs/074` rule 6 says the dark UI *is* the positioning — dark is the intended default,
  light is a designed equal rather than an inversion.
- Surfaces and the eight technique colours are the app's own values from
  `JustBreathe/Template/Core/Constants/AppColors.swift`, dark and `*Light` variants.
- **The four phase colours are derived, not shipped.** The app has no light variant for
  inhale/hold/exhale/pause; the light values in `global.css` were darkened from the dark
  ones. If the app ever ships real light variants, replace them.
- Type: system rounded stack (the app is SF Pro `design: .rounded`, 74 call sites) for
  display, IBM Plex Mono for every label, value and table cell. One webfont, self-hosted in
  `public/fonts` (latin and cyrillic subsets, the 400 latin file preloaded); no Google Fonts request.
- Never declare a colour only inside a media or `[data-theme]` block — it would be undefined
  in the un-stamped default state. Tokens first, always.
- `og:image:width/height` in `BaseLayout` are hardcoded to match `public/og-image.jpg`
  (1200×675). Change both together.
- **No `favicon.svg`.** An `image/svg+xml` icon wins over PNG everywhere that supports it, so
  a stale one would silently override every other icon.

## Relationship to refresher.overx.ai
`tryrefresher.app` is the canonical host as of 2026-09-03. `refresher.overx.ai` stays live and is
**not** to be torn down — referral links carrying it are already in the wild, and the app keeps
`applinks:refresher.overx.ai` alongside the new host permanently. Two hosts, one app.

This site now carries what the old one carried: `/`, `/privacy`, `/terms`, `/support` (all 200),
the AASA at `public/.well-known/apple-app-site-association`, and `/r/<code>`. The App Store Connect
URLs (`fastlane/Deliverfile`) move with the 2.0.0 submission.

**`/r/<code>` is a rewrite, not a route.** `output: 'static'` cannot prerender an unbounded code
space, so `vercel.json` rewrites `/r/:code([A-Z0-9]{4,16})` onto the single `src/pages/r.astro`,
which reads the code from `location.pathname`. That regex is not decoration — it matches
`AppDelegate.referralCodeFromURL`, so a code the app would reject 404s here instead of deep-linking
into a dead redemption. It is also the only page on the site with client JavaScript.

## The site describes 2.0.0, which is not on the App Store yet
The store serves `Refresher: Breathing & Focus` 1.5.0 (build 30). The rename to
`Breathing & HRV`, the French and Dutch voices, the heart-rate delta and the HRV trend are all
real and **committed** in the app repo, but 2.0.0 has not been archived, uploaded or submitted —
App Store Connect has no 2.0.0 version at all. User decision 2026-09-02: write for 2.0.0 and
accept the temporary mismatch.
Re-verify `seo/product.md` against the store when 2.0.0 ships.

## Workflows
- Copy changes go through `/seo`: ground against `seo/product.md`, two anti-slop passes against
  `seo/banned.md`, then an independent score with the skill's rubric. Threshold 80.
- Verify: `npm run build`, then the greps in README "Verification".
- Preview: `npm run preview`, read every page at 320px and 1440px in both colour schemes.

## Code comments

- **A comment is written only when it is essential to understanding intricate logic** — a non-obvious
  algorithm, a workaround and why the obvious way fails, an invariant the code cannot state. If the
  code already says it, the comment is noise and gets deleted.
- **No boilerplate docstrings.** Nothing on getters, setters, DTOs, config, plumbing, or anything the
  signature already says. Never a comment "just in case".
- Comments rot; code does not. A wrong comment is worse than none.
