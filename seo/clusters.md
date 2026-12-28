# Topic clusters

## Pillar: the pacer (LIVE)
- **URL:** https://tryrefresher.app/
- **Target:** `breathing pacer app`
- **Why:** the weakest SERP of the seven scanned (almost pure App Store listings, one brand
  site, no listicles, no Calm/Headspace, no Reddit), and "pacer" is literally the product noun.
  The app already ranks #63 for `breathing pacer` and #57 for `paced breathing` in the US store.

Supporting pages (all judged ≥80 before publish):
| slug | target | status |
|---|---|---|
| `/coherent-breathing-app` | coherent breathing app | live 2026-09-02 |
| `/hrv-breathing-app` | hrv breathing app | live 2026-09-02 |
| `/box-breathing-app` | box breathing app | live 2026-09-02 |
| `/4-7-8-breathing-app` | 4-7-8 breathing app | live 2026-09-02 |
| `/ice-and-fire-power-breathing-app` (was /wim-hof-breathing-app) | power breathing app | live 2026-09-23 (judge: 76 → 86) |
| `/custom-breathing-pattern-app` | custom breathing pattern app (Builder) | live 2026-12-14 (weekly run, judge 88; inbound from /4-2-6-2-breathing, /box-breathing-app, /4-7-8-breathing-app, /coherent-breathing-app, /techniques) |

## Cluster: technique explainers
Informational intent, feeds the pillar. Rendered through `TechniqueLayout` with the `article`
prop: Article schema and a byline, no hero badge or datasheet.
- resonance frequency breathing — what it is, how to find yours → `/resonance-frequency-breathing`
  (writing 2026-10-09; inbound from /coherent-breathing-app, /hrv-breathing-app, /box-breathing-app)
- paced breathing — what it is, the numbers in seconds, the evidence → `/paced-breathing`
  (2026-11-09; inbound from /coherent-breathing-app, /resonance-frequency-breathing, /hrv-breathing-app)
- Apple Watch breathing heart rate: where Apple shows it, before vs after, the in-session HRV dispute → `/apple-watch-breathing-heart-rate`
  (2026-11-16, weekly run, judge 85; inbound from /hrv-breathing-app, /coherent-breathing-app, /paced-breathing)
- box breathing vs 4-7-8 — both rounds on one clock, which for which moment → `/box-breathing-vs-4-7-8`
  (2026-12-07, weekly run, judge 83; inbound from /box-breathing-app, /4-7-8-breathing-app, /5-minute-box-breathing, /paced-breathing)
- how long to do box breathing: rounds against minutes, who recommends what → `/how-long-to-do-box-breathing`
  (2026-12-28, weekly run, judge 89; inbound from /box-breathing-app, /5-minute-box-breathing, /box-breathing-vs-4-7-8, /techniques)

## Cluster: sessions with video
Do-it-now intent: the page's main content is one of our YouTube sessions (click-to-play, `VideoObject`),
plus the arithmetic of the length. The `... app` pages keep app intent and link here. Spec 002.
| slug | target | status |
|---|---|---|
| `/5-minute-box-breathing` | 5 minute box breathing | live 2026-11-18 (judge 77 → 85); inbound from /box-breathing-app, /4-7-8-breathing-app, /paced-breathing |
| `/4-7-8-breathing-for-sleep` | 4-7-8 breathing for sleep | live 2026-11-18 (judge 85); inbound from /4-7-8-breathing-app, /5-minute-box-breathing, /paced-breathing |
| `/4-2-6-2-breathing` | 4-2-6-2 breathing | live 2026-11-18 (judge 82); inbound from /box-breathing-app, /5-minute-box-breathing, /paced-breathing |

## Notes
- Format Google rewards here (from the strongest ranking page, vayu-prana.com/box-breathing-app):
  H1 as the exact query noun phrase → what-is explainer → why-this-app feature grid → when/how-to
  with concrete durations → FAQ 4-5 questions → CTA → internal links to sibling technique pages.
  It carries FAQPage + HowTo + SoftwareApplication schema; the others carry far less.
- A competitor ranks with ~400 words and three headings (symbreathing.app). The bar is beatable.
- One-URL-per-query is the architecture that works in this space.
- **Learn, 2026-11-02 (`/coherent-breathing-app`, 10% CTR: 2 clicks / 20 impressions, 28 days,
  position 16.6; next best is /wim-hof-breathing-app at 6%, every other page 0%).** Its title is
  the exact query plus one number the searcher can check against what they already know:
  "Coherent breathing app at 5.5 breaths per minute". The others promise an attitude ("that shows
  what it can measure") or a feature, not a spec. Its short answer then opens with the query noun,
  the platforms and the same number in the first sentence, and states "free from the first
  session" before any condition. Copy that shape: query + a concrete spec in the title, and a
  first sentence that names product, platforms and the number. Applied to /hrv-breathing-app on
  2026-11-02 in part: the title now names iPhone and Apple Watch, the words in its one visible
  query; the 5.5 spec stays in the description and short answer. Re-check its CTR in four weeks.
- **Learn, 2026-11-25:** /coherent-breathing-app went from position 16.6 to 6.1 (3.9 in the last
  7 days), 39 impressions, 1 click. Its best query is "5.5 breathing app" (10 impressions, position 4.3): the
  number in the title is itself searched. Keep putting the spec in the title.
- **Video indexing, 2026-11-25:** Google indexed the video on /4-7-8-breathing-for-sleep and
  /4-2-6-2-breathing, and called it supplementary on /5-minute-box-breathing and /paced-breathing.
  Same layout; the two that passed name the session or video in their title. A guess, under test
  on /5-minute-box-breathing.

## de pilot (spec 001)
Native German technique pages at `/de/{slug}`, self-canonical, no hreflang.
| slug | target | status |
|---|---|---|
| `/de/kohaerentes-atmen` | kohärentes Atmen | live 2026-10-26 (judge 74 → 84) |
| `/de/box-atmung-app` | Box-Atmung App | live 2026-10-26 (judge 81) |
| `/de/resonanzatmung` | Resonanzatmung | live 2026-11-23 (weekly run, judge 84; personal-rate explainer, the how-to stays on kohaerentes-atmen; TOPIC_PEERS with /resonance-frequency-breathing) |

- Inbound links: **limit fixed 2026-11-02.** `siblings` still resolve in the page's own locale, but `TOPIC_PEERS` in `src/site-pages.ts` now links every page to its topic equivalents in the other locales (en ↔ de ↔ es), labelled with the target's own H1 and language name. Not hreflang: each page stays self-canonical. Each de/es pilot page went from 1 inbound link to 3. A new de/es page joins an existing `TOPIC_PEERS` group (or starts one with its en equivalent) and adds itself to the same-locale pages' `siblings`.

## es pilot (spec 001)
Native Spanish technique pages at `/es/{slug}`, self-canonical, no hreflang.
| slug | target | status |
|---|---|---|
| `/es/respiracion-coherente` | respiración coherente | live 2026-11-02 (judge 89) |
| `/es/respiracion-cuadrada` | respiración cuadrada / respiración de caja | live 2026-11-02 (judge 80) |

- Inbound links: see the de pilot note; the same `TOPIC_PEERS` fix applies (1 → 3 inbound each).

## Phase 2 articles (2026-12-02)
One native article per new language, all on the coherent topic, each in the coherent `TOPIC_PEERS` group (linked from
the en/de/es coherent pages, the en home and its own language home). Self-canonical, no hreflang.
| slug | target | status |
|---|---|---|
| `/fr/coherence-cardiaque-exercice` | cohérence cardiaque exercice | live 2026-12-02 (judge 87) |
| `/pt/coerencia-cardiaca` | coerência cardíaca como fazer | live 2026-12-02 (judge 82) |
| `/ru/kogerentnoe-dyhanie` | когерентное дыхание | live 2026-12-02 (judge 84) |
| `/it/coerenza-cardiaca-esercizi` | coerenza cardiaca esercizi | live 2026-12-02 (judge 83) |
| `/nl/hartcoherentie-ademhaling` | hartcoherentie ademhaling | live 2026-12-02 (judge 85) |
| `/tr/koherent-nefes` | koherent nefes | live 2026-12-02 (judge 86) |
| `/ja/coherence-kokyuho` | コヒーレンス呼吸法 やり方 | live 2026-12-02 (judge 89) |
| `/zh-hant/xiezhenshi-huxi` | 諧振式呼吸 | live 2026-12-02 (judge 88) |
| `/hi/coherent-breathing-kaise-kare` | coherent breathing कैसे करें | live 2026-12-02 (judge 86) |

## Language homes (2026-11-29)
One home per app language: /de /es /fr /it /nl /pt /ru /tr /hi /ja /zh-hant, true twins of `/`
in one hreflang group with x-default (the ffly pattern: its language homes bring most of its clicks).
Copy is native per market (`src/i18n/home/{locale}.ts`), titles from local searches, technique
names from the app's catalog. Independent judge 86 to 94, all pass. Next: one native article per
new language (phase 2 of the plan), starting with the coherent / cohérence cardiaque topic, each
joining the coherent TOPIC_PEERS group and linked from its own home. Recheck per-locale home
impressions in GSC (browser) on 2026-12-13 and 2026-12-27; a home at 0 impressions after 3 months
is pruned.
