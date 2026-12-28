# Keyword backlog

Two different marketplaces, tracked together because they inform each other but rank
independently.

- **App Store columns** (pop / diff / rank) are **measured**, pulled from the Astro MCP for
  app `6759679041`, US store, 2026-09-01. Not estimates.
- **Web verdict** comes from a SERP scan on 2026-09-02. Caveat recorded there: Google, Bing and
  DuckDuckGo all blocked scraping, so result *pools* are real but *rank order* is not verified,
  and no real People Also Ask box was captured.

## Backlog

| keyword | cluster | intent | ASO pop | ASO diff | ASO rank | web SERP verdict | status |
|---|---|---|---|---|---|---|---|
| breathing pacer app | pillar | product-page | 5 | 38 | **#63** | **best target.** Weakest SERP of seven: near-pure App Store listings, one brand site, no listicles, no Calm/Headspace, no Reddit | **pillar (live)** |
| paced breathing | explainer | definition / how-to | 9 | 17 | #57 | supports the pillar. SERP 2026-11-09: therapy, DBT and menopause pages (saprea, nowmattersnow, mymenoplan, oxygenadvantage, counselling sites), 800-1,500 words; none convert counts to breaths per minute | published 2026-11-09 (judge 86) |
| coherent breathing app | technique | product-page | 5 | 44 | **#193** ⚠ | strong. symbreathing.app ranks with ~400 words and 3 headings | published 2026-09-02 |
| hrv breathing app | technique | product-page | 5 | 39 | #59 | second wave. Store listings dominate; two weak indie brand sites hold slots | published 2026-09-02 |
| box breathing app | technique | product-page | 7 | 21 | #1000 | winnable but must match vayu-prana's depth: ~1,300 words, HowTo + FAQPage schema | published 2026-09-02 |
| 4-7-8 breathing app iphone | technique | product-page | 5 | 23 | #104 | hardest. 6+ App Store SKUs plus an Othership listicle; "iphone" pulls Google to apps.apple.com | published 2026-09-02 |
| resonance frequency breathing | explainer | definition | 6 | 39 | #69 | **article, not a landing page.** An NCBI paper and a PR release rank. Consider a free in-browser pacer, as allos.app does. Re-scanned 2026-10-09 (Google en/US, user's browser): PMC paper first, then blog explainers, Frontiers, a May 2026 Nature RCT, YouTube, Reddit; no PR release seen. PAA in `seo/drafts/resonance-frequency-breathing.md`. In-browser pacer skipped: the site ships no client JS | published 2026-10-09 |
| apple watch breathing heart rate | explainer | how-to | 5 | 40 | #142 | **article.** support.apple.com holds two slots; intent splits between Apple's built-in Breathe app and third-party. SERP 2026-11-16: Apple Breathe and heart rate guides, then vendor blogs (sanolabs, soft-breathe, athlytic) that disagree on in-session HRV | published 2026-11-16 (weekly run; judge 85) |
| wim hof method | technique | product-page | 9 | 19 | **#37** | best-owned term in the store. SERP 2026-09-23 (`wim hof breathing app`): official WHM app + App Store, one indie page (vayu-prana, ~1,200 words). Target `wim hof breathing app` | published 2026-09-23 |
| 5 minute box breathing | sessions with video | do-it-now | | | | YouTube (vidIQ 2026-11-18): 7,559/mo, `box breathing 5 minutes` 12,190. Google SERP: web timers and follow-along sessions | published 2026-11-18 |
| 4-7-8 breathing for sleep | sessions with video | do-it-now | | | | YouTube 4,374/mo; Google SERP all articles, none with a session to follow | published 2026-11-18 |
| 4-2-6-2 breathing | sessions with video | definition / do-it-now | | | | no page on the web defines it; named only as a gentler 4-4-6-2 variant | published 2026-11-18 |
| 7-7 breathing | sessions with video | do-it-now | | | | SERP 2026-11-30: no defined protocol; Google answers with 4-7-8 pages (Cleveland Clinic, WebMD, Samaritans), one Prana Breath '7 by 7' preset page (olekdia). Weekly run skipped it: cannibalizes /4-7-8-breathing-app and /4-7-8-breathing-for-sleep, no experience.md item, no 7-7 session in src/videos.ts | idea |
| 5 minute breathing exercise | sessions with video | do-it-now | | | | YouTube 4,990/mo. Weekly run 2026-11-30 skipped: same do-it-now intent and same box5 video as /5-minute-box-breathing; route to `refresh 5-minute-box-breathing` (title/H2 for the generic query), not a new URL | idea |
| breathing exercise for sleep | sessions with video | do-it-now | | | | YouTube 10,457/mo; crowded (Healthline etc.). Weekly run 2026-11-30 skipped: overlaps /4-7-8-breathing-for-sleep; refresh that page toward the generic query first | idea |
| vagus nerve breathing | technique | definition | 14 | 11 | #80 | not scanned. Weekly run 2026-11-30 skipped: no experience.md item, and the topic invites the medical/causal claims product.md bans. Needs an owner item (e.g. why extended exhale is level-gated) before writing | idea |
| box breathing vs 4-7-8 | technique explainers | comparison | | | | SERP 2026-11-30 (US): sportskeeda, longevity.technology, satyori, alar.my, loam, shapes.inc, Tom's Guide, acibadem; listicle blogs, no head-to-head trial, sources disagree on panic. None shows both patterns on one timeline or the cycle math (16 s vs 19 s a round). No cannibalization: /box-breathing-app and /4-7-8-breathing-app are app intent; planned in clusters.md. Experience fit: box and 4-7-8 decisions (fixed phases, defaults 18 rounds 4:48 and 16 rounds 5:04, the 4-8 cycles text vs the default); videos box5 and p478_10 exist Published 2026-12-07 (weekly run) at /box-breathing-vs-4-7-8, judge 83 PASS; inbound from /box-breathing-app, /4-7-8-breathing-app, /5-minute-box-breathing, /paced-breathing | published |
| custom breathing pattern app | pillar | product-page | | | | SERP 2026-11-30: pure App Store listings (Breathe: relax & focus, The Breathing App, BreathAnchor, Breath Routine, BreathRPG, Breath Control); no brand site with a written page. Experience fit: Builder limits (1-8 phases, 0.5-60 s, holds to 180 s, 1-20 repeats, 1-5 blocks, per-phase voice cue) and the 4-2-6-2-only-in-Builder decision. Builder is Premium, the page must say so in the first screen Published 2026-12-14 (weekly run) at /custom-breathing-pattern-app, judge 88 PASS (twice, fixes applied after each); SERP re-checked 2026-12-14, still listings only; inbound from /4-2-6-2-breathing, /box-breathing-app, /4-7-8-breathing-app, /coherent-breathing-app and the /techniques hub | published |
| breathing app with heart rate | pillar | product-page | | | | SERP 2026-11-30: App Store listings that ship before/after heart rate (Breathing Trainer: HRV Calm, HRV Flow, iKima, Pausality, HRV4Biofeedback) and Apple's Breathe support pages. No superiority claim possible (product.md). Cannibalization risk with /apple-watch-breathing-heart-rate and /hrv-breathing-app: check GSC queries first; may be a refresh of /hrv-breathing-app. Experience fit: heart-rate delta decision (3 samples or no row, tracking off by default) | idea |
| physiological sigh app | technique | product-page | | | | SERP 2026-11-30: a standalone Physiological Sigh app, Oura blog, Insight Timer, Calmerra and sMoment listings, Peloton on cyclic sighing. In Refresher the sigh is level-gated (Level 10, one free try), so the page leads with a gate. No experience item yet | idea |
| extended exhale breathing | technique | definition / how-to | | | | SERP 2026-11-30 (`extended exhale breathing 4-8`): folds into 4-7-8 pages; only an Insight Timer track teaches 4 in, 8 out. Weak standalone demand. Level-gated in the app; no experience item | idea |
| apple watch breathing app | pillar | product-page | | | | SERP 2026-12-21 (US): App Store listings only (Breazee, SlackTide Breathing, Breath Calm, Breathe O'Clock, BreathWorx, Breathe+ for watch) plus Apple's Breathe support page; no brand site with a written page. Intent is choosing a third-party Watch app, distinct from /apple-watch-breathing-heart-rate (Apple Breathe + heart rate how-to). Fit: Watch companion app, heart rate before/after; fence: Wim Hof on Watch ignores per-round retention. Experience fit: heart rate delta rule (three samples, omits the row otherwise). Weekly research 2026-12-21 | idea |
| siri breathing exercise | pillar | how-to | | | | SERP 2026-12-21 (US): Calm and Ten Percent Happier support pages ("Add to Siri"), Shuu listing ("help me breathe" after a first session), Apple newsroom 2019 on Siri Shortcuts; no breathing-specific guide. Fit: Siri and App Shortcuts start a technique (AppShortcuts.swift). No experience.md item yet: needs an owner item (e.g. why voice start, which phrase) before writing. Weekly research 2026-12-21 | idea |
| how long should you do box breathing | technique explainers | definition | | | | Weekly run 2026-12-28: live at /how-long-to-do-box-breathing (judge 89 PASS). Demand: ten en-US autocomplete suggestions for the phrase, plus `how many rounds of box breathing should i do` and `how many times a day box breathing`. SERP 2026-12-28 ranks two pages titled with the exact question (shamashalidina.com, atleast.app), so it is its own intent; /5-minute-box-breathing keeps the play-it-now video intent. Angle: the 2023 trial set the side length per person, so 5 minutes is 19 rounds only at 4 s | published |
| how many rounds of wim hof breathing | technique explainers | definition | | | | SERP 2026-12-21 (US): wimhofmethod.com breathing-exercises page (retention length "not the point"), Healthline, declutterthemind timer, Insight Timer sessions (4 rounds, 3-min holds), cymbiotika blogs. Common answer 3-4 rounds, 30-40 breaths. Fit: Wim Hof experience item (every number adjustable, separate retention per round, +10 s / Skip to Recovery); fence: tuning is Premium after the first five sessions. Cannibalization check vs /wim-hof-breathing-app (app intent): a separate explainer is defensible, else an H2 there. Weekly research 2026-12-21 | idea |
| wim hof breathing timer | technique | tool | | | | SERP 2026-12-21 (US): free web timers (declutterthemind, two GitHub Pages timers, intervaltimer.com) and the official app. Tool intent the site can't serve (no web app, product.md); only worth it as the app's page with a clear 'iPhone app, not a web timer' first line. Low priority. Weekly research 2026-12-21 | idea |

## What the ASO data says about positioning

The anti-persona terms are measurably dead, which is `docs/074`'s thesis confirmed rather than
asserted: `anxiety relief` pop 31 → rank **#1000**, `calm` pop 68 → **#1000**, `anxiety` pop 8 →
**#1000**, `relax` pop 9 → **#1000**. Meanwhile every term the app actually ranks for is a
technique or a mechanism: `wim` #21, `wim hof method` #37, `paced breathing` #57,
`hrv breathing` #59, `breathing pacer` #63, `vagus` #80.

Two things to watch, both App Store problems rather than website ones:

1. **`coherent breathing` collapsed from #9 to #193** in one cycle (−184). Nothing in the
   website's control. Worth an ASO session.
2. **`hrv` is pop 27, difficulty 51, rank #1000.** `docs/074 §6` argues the name change unlocks
   it, and the top 15 for `hrv` contains apps with 0 ratings, so authority is not the barrier.
   But the rename is **uncommitted** — it cannot move until 2.0.0 ships.

## Rules for this backlog
- Nothing moves to `writing` without a cannibalization check against `published.md`.
- Verify PAA manually in an incognito browser before writing any FAQ. The SERP scan could not
  capture one.
- One URL per query. That is the architecture that works in this space.

## People Also Ask, captured 2026-09-02 (Google, en/US, the user's own browser)

- box breathing app: Do navy SEALs actually use box breathing? · What is the best free breathing app? · Is box breathing healthy? · Is there a free version of Breathwrk?
- coherent breathing app: What is the best free breathwork app? · Is the coherence app free? · Is there an app that can help with resonant breathing? · What is the best app for breathing practice?
- hrv breathing app: What is the best HRV app? · Can a phone app measure HRV? · How to do HRV breathing? · Is there an app that can help with resonant breathing?
- 4-7-8 breathing app: Does the 4-7-8 breathing method work? · What is the 4-7-8 breathing method? · How many times a day should I do 4-7-8 breathing? · What is the best breathing app?

"Best app" questions are answered on-page only as "what is free in Refresher"; never as a superiority claim.

## de research (2026-10-24, `/seo research --lang de`)

Native seed terms, searched in German: Box-Atmung, 4-7-8 Atemtechnik, kohärentes Atmen, Resonanzatmung, HRV Atmung,
Atemtrainer App, Wim Hof Atmung. Not seeded from the English backlog. Volumes are **estimated** from SERP shape only (no
keyword tool, no ASO pull for the DE store yet). Caveat: the search tool runs from the US, so pools are indicative and rank
order is not verified; no German People Also Ask box was captured.

What the German SERP looks like: App Store listings and app aggregators (mwm.ai, appfollow, similarweb) dominate the
"App" queries; editorial content is iphone-ticker.de app news, the wandernundmehr.at FAQ farm, health magazines
(Zentrum der Gesundheit) and university handouts (Uni Würzburg, ZHAW PDFs) for the techniques. No German brand site
explains a technique and its pacer on one page, which is the shape the English technique pages rank with.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| Box-Atmung App | de | technique | product-page | low (est.) | Pure store listings and aggregators (BoxMind, Calma, AtemFlow Studio, coddykit) plus Othership's English list; no German explainer page with a pacer. Experience fit: "Box. I fixed box at 4-4-4-4" | published 2026-10-26 → /de/box-atmung-app (judge 81) |
| kohärentes Atmen | de | technique | how-to / definition | med (est.) | Uni Würzburg handout (5,5 s ein, 5,5 s aus, 10-20 Wiederholungen, "Stoppuhr oder App"), ZHAW PDF, IWW Praxisangebot, a tredition book, Garmin manual. Informational, thin, no app page. Strongest fit: the 5.5 s default decision (Lehrer and Gevirtz) | published 2026-10-26 → /de/kohaerentes-atmen (judge 74 → 84) |
| Resonanzatmung | de | explainer | definition | low (est.) | Mostly English papers (PubMed 2017, 2025) and vendor pages (Aria Breath, Polar Serene, triagemethod). A German explainer would face almost no native competition. Must not cannibalise `kohärentes Atmen`: pick one page per intent (definition of the personal rate vs how-to). 2026-11-23 SERP (web search, German queries): IWW Praxisangebot, Garmin and Whoop blogs on breathing rate, Uni Würzburg handout, sportaerztezeitung HRV biofeedback, Barmer, DHMD workshop slides; all give the 6/min average, none says how to find the personal rate | published 2026-11-23 → /de/resonanzatmung (weekly run; judge 84) |
| 4-7-8 Atemtechnik App | de | technique | product-page | low-med (est.) | iphone-ticker.de app news (Calmaria), wandernundmehr FAQs, Zentrum der Gesundheit ("Evidenz noch begrenzt"), indie listings (478 Breathe, four seven eight). Fit: "4-7-8. the ratio is the method" | idea |
| Atemübung Apple Watch Herzfrequenz | de | explainer | how-to | low (est.) | support.apple.com (Achtsamkeit app, Atemfrequenz 4-10), macwelt, appgefahren HRV tag, store listings. Intent splits between Apple's built-in Breathe and third-party apps. Needs the heart-rate delta facts from product.md (Watch only) | idea |
| Wim Hof Atmung App | de | technique | product-page | low (est.) | Official "Wim Hof Methode: Atmung, Kälte" DE listing owns it, plus spam/APK pages. Low priority: the official app is the answer most searchers want | idea |

Suggested first pick for a de write slot: `kohärentes Atmen` (most informational demand, thinnest native competition,
strongest experience fit), then `Box-Atmung App`.

Sources (de):
- https://www.uni-wuerzburg.de/fileadmin/ext00216/2022/Atemuebungen_Petko_Schenk.pdf
- https://www-ub22.zhaw.ch/storage/psychologie/upload/forschung/beratung/Atemuebungen.pdf
- https://www.iww.de/pp/perspektiven/praxisangebot-fuenf-atemzuege-zur-ruhe-die-wirkung-der-kohaerenten-atemtechnik-f172177
- https://www.iphone-ticker.de/4-7-8-atemtechnik-calmaria-will-bei-angst-unruhe-und-stress-helfen-232679
- https://www.wandernundmehr.at/faq/was-ist-die-4-7-8-methode
- https://www.zentrum-der-gesundheit.de/news/gesundheit/allgemein-gesundheit/4-7-8-atemtechnik
- https://apps.appfollow.io/ios/atemubungen-boxmind/6473701182?country=de
- https://apps.apple.com/de/app/atemflow-studio/id6467029838
- https://othership.us/resources/best-box-breathing-apps
- https://pubmed.ncbi.nlm.nih.gov/28890890/
- https://pubmed.ncbi.nlm.nih.gov/39864026/
- https://support.polar.com/de/serene-guided-breathing-exercise
- https://support.apple.com/de-de/guide/watch-ultra/apd371dfe3d7/9.0/watchos
- https://www.macwelt.de/article/986455/apple-watch-warum-sie-uns-ans-atmen-erinnert.html
- https://apps.apple.com/DE/app/id890471578

---

## es research (2026-10-24, `/seo research --lang es`)

Native seed terms, searched in Spanish: respiración cuadrada, respiración de caja, respiración 4-7-8, respiración
coherente, variabilidad de la frecuencia cardiaca (VFC) Apple Watch, método Wim Hof. Locale is es-ES (`LOCALES.es`), but
the pools mix Spain, Mexico and Argentina. Volumes are **estimated** from SERP shape only; the search tool runs from the US,
so rank order is not verified and no Spanish PAA box was captured.

What the Spanish SERP looks like: App Store listings (mostly non-Spanish developers with an es listing) and mwm.ai
aggregator pages for the "app" queries; news and lifestyle media (iProfesional, Moncloa, Tua Saúde) for the techniques,
often framed as "the Navy SEAL trick" or anxiety relief, which product.md and docs/074 keep us away from. Italian pages
(my-personaltrainer.it) leak into "respiración cuadrada", a sign of thin native supply.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| respiración coherente | es | technique | how-to / definition | med (est.) | Tua Saúde news, English blogs (blackroll, sunway), a Finnish project page. No Spanish page pairs the 5,5 s rhythm with a pacer. Strongest fit: the 5.5 s default decision (Lehrer and Gevirtz) | published 2026-11-02 → /es/respiracion-coherente (judge 89) |
| respiración cuadrada / respiración de caja | es | technique | how-to | med (est.) | iProfesional (Jul 2026), Moncloa ("método de los militares"), a Spanish PDF, Italian my-personaltrainer pages, store listings (Stamina & Box Breathing Zone, a freediving app). Write as how-to with the fixed 4-4-4-4 decision; avoid the anxiety framing | published 2026-11-02 → /es/respiracion-cuadrada (judge 80) |
| app respiración 4-7-8 | es | technique | product-page | low-med (est.) | Store listings with es pages (Ejercicios de respiración, YourBreath, 478 Breathe) and mwm.ai. Product intent; a native landing page would be one of very few non-listing results | idea |
| variabilidad de la frecuencia cardiaca respiración Apple Watch | es | explainer | how-to | low-med (est.) | PMC validity study (Series 6 vs lab ECG), mwm.ai (HRV Tracker), livity-app.com/es blog, watchgeneration.fr. Must use the sanctioned HRV sentence only ("30-day trend", never a per-session delta) | idea |
| método Wim Hof app | es | technique | product-page | low (est.) | Official "Método Wim Hof: Respiración" MX listing, getfitcraft.com/es guide (safety warnings), APK sites. Low priority | idea |

Suggested first pick for an es write slot: `respiración coherente`, then `respiración cuadrada`.

Sources (es):
- https://www.tuasaude.com/es/news/?p=3856
- https://blackroll.com/eu/en/article/coherent-breathing
- https://www.iprofesional.com/salud/439180-la-tecnica-de-meditacion-que-recomiendan-para-eliminar-el-estres-diario
- https://www.moncloa.com/2025/08/18/ansiedad-redujo-respiracion-3255887/
- https://cdn.document360.io/06daeaa7-7f41-443e-bcc0-1934f99876f8/Images/Documentation/Box%20Breathing%20%5BSp%5D.pdf
- https://apps.apple.com/es/app/ejercicios-de-respiraci%C3%B3n/id1510785436
- https://mwm.ai/es/apps/yourbreath/6754709063
- https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12031371/
- https://livity-app.com/es/blog/how-to-track-stress-on-apple-watch
- https://apps.apple.com/MX/app/id890471578
- https://getfitcraft.com/es/guides/wim-hof-breathing-method

## fr research (2026-12-02, `/seo write --lang fr`)

Native seed terms, searched in French on google.fr (`hl=fr`, `gl=fr`, the owner's browser): cohérence cardiaque,
respiration cohérente, exercice de respiration 5 minutes. French searchers say "cohérence cardiaque", almost never
"respiration cohérente". Volumes were **not measured** (no keyword tool); the tier is read from SERP shape. No French
People Also Ask box was captured.

What the French SERP looks like: health institutions (chu-lyon.fr, santementale-info-service.fr, ulaval.ca), physio
and coaching blogs (fullphysio.com, campus.coach), 5-minute timer videos. Every page opened teaches 6 breaths per
minute (5 s / 5 s, "méthode 365"); none mentions 5,5 s, and none is an app page.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| cohérence cardiaque exercice | fr | technique | how-to | med (est., not measured) | Institution sheets and timer videos, all at 5 s / 5 s. Gap: why an app starts at 5,5 s and how to set the exact 365. Fit: the 5.5 s default decision | published 2026-12-02 → /fr/coherence-cardiaque-exercice (judge 87) |
| cohérence cardiaque 5 minutes | fr | technique | how-to / video | med (est., not measured) | Related search; YouTube timers dominate. Covered inside the exercise page, a video page would be the real answer | idea |
| cohérence cardiaque 365 | fr | technique | definition | low-med (est., not measured) | Related search; O'Hare's method. Must not cannibalise the exercise page | idea |
| cohérence cardiaque danger | fr | explainer | definition | low (est., not measured) | Related search. Medical frame; answered as one FAQ on the exercise page, not a page of its own | idea |
| cohérence cardiaque exercice gratuit | fr | technique | tool | low (est., not measured) | Related search; app intent, belongs to the /fr home | idea |

## pt research (2026-12-02, `/seo write --lang pt`)

Native seed terms, searched in Brazilian Portuguese (`hl=pt-BR`, `gl=br`): coerência cardíaca, respiração coerente,
respiração ressonante, respiração 365. Google BR autocomplete returns no long tail for "respiração coerente" or
"respiração ressonante"; the demand sits under "coerência cardíaca" (como fazer, exercícios, o que é, app). Volumes were
**not measured**. The SERP pool came from a US-based search tool, so rank order is not verified; no PAA box was captured.

What the Brazilian SERP looks like: Tua Saúde on top, a Withings blog in European Portuguese, a UNESP dissertation,
Spanish and French pages leaking in, App Store listings, Catraca Livre and Correio Braziliense. Native step-by-step
content is thin; no page explains 5 s against 5,5 s.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| coerência cardíaca como fazer | pt | technique | how-to | med (est., not measured) | Tua Saúde and Correio Braziliense teach 5 s / 5 s and the 365. Gap: where 5 and 5,5 come from, with a pacer. Fit: the 5.5 s default decision | published 2026-12-02 → /pt/coerencia-cardiaca (judge 82) |
| coerência cardíaca exercícios | pt | technique | how-to / list | med (est., not measured) | Autocomplete. Same intent as "como fazer": refresh the live page, no second page | idea |
| respiração coerente | pt | technique | definition | low (est., not measured) | Auto-translated verywellmind and PMC, breathball.com, Spotify. No autocomplete tail; used as the app's technique name on the page | idea |
| respiração 365 | pt | technique | definition | low (est., not measured) | Autocomplete. Covered as one section and one FAQ | idea |
| app coerência cardíaca | pt | technique | product-page | low (est., not measured) | Autocomplete; store listings (Coherence, Inner Balance). Belongs to the /pt home | idea |

## ru research (2026-12-02, `/seo write --lang ru`)

Native seed terms, searched in Russian on google.ru (`hl=ru`, the owner's browser): когерентное дыхание, резонансное
дыхание, дыхание по квадрату, дыхание 4-7-8. Volumes were **not measured**; the tier is read from SERP shape. No Russian
People Also Ask box was captured.

What the Russian SERP looks like: «Комсомольская правда» (kp.ru health section), Welltory's help centre, Men Today, b17.ru
psychologist blogs and online breathing timers. The pages give 5 s or 6 s per phase; none explains 5,5 s, and none pairs
the technique with an app's pacer.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| когерентное дыхание | ru | technique | how-to / definition | med (est., not measured) | kp.ru, Welltory, Men Today, b17, online trainers; 5 s or 6 s per phase. Gap: where 5, 6 and 5,5 come from, with a pacer. Fit: the 5.5 s default decision | published 2026-12-02 → /ru/kogerentnoe-dyhanie (judge 84) |
| резонансное дыхание | ru | explainer | definition | low-med (est., not measured) | Near-synonym in popular texts. Must not cannibalise `когерентное дыхание`: a second page only as the personal-rate explainer, like /de/resonanzatmung | idea |
| когерентное дыхание таймер онлайн | ru | technique | tool | low (est., not measured) | Online trainers; weak fit for an app page | idea |
| дыхание по квадрату | ru | technique | how-to | med (est., not measured) | lifehacker.ru, t-j.ru and similar. Fit: "Box. I fixed box at 4-4-4-4" | idea |
| дыхание 4-7-8 | ru | technique | how-to | med (est., not measured) | Sleep framing dominates. Fit: "4-7-8. the ratio is the method" | idea |

## it research (2026-12-02, `/seo write --lang it`)

Native seed terms, searched in Italian on google.it (`hl=it`, `gl=it`, the owner's browser): respirazione coerente,
coerenza cardiaca esercizi; autocomplete for "coerenza cardiaca". Italians search "coerenza cardiaca", not the app's
"Respirazione coerente". Volumes were **not measured**. No People Also Ask box was shown.

What the Italian SERP looks like: YouTube timer videos (Repubblica e Cantone Ticino), it.wikipedia, ixcoach, klinikos.eu,
an Italian biovie.fr page, online timers (chutex), stress-framed blogs. Everything teaches 6/min, 5 s + 5 s; nobody
mentions 5,5 and none is an app page.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| coerenza cardiaca esercizi | it | technique | how-to | med (est., not measured) | YouTube timers, klinikos.eu, biovie.fr (it), online timers; nobody explains 5,5. Fit: the 5.5 s default decision | published 2026-12-02 → /it/coerenza-cardiaca-esercizi (judge 83) |
| coerenza cardiaca come si fa | it | technique | how-to | low (est., not measured) | Single autocomplete tail, same pages rank; covered by the answer and FAQ 1 | idea |
| coerenza cardiaca 365 | it | technique | definition | med (est., not measured) | Book and PDF intent (O'Hare, Macro); covered as an H2 and FAQ, no separate page | idea |
| coerenza cardiaca app | it | technique | product-page | low-med (est., not measured) | App Store listings; belongs to the /it home | idea |
| respirazione coerente | it | technique | definition | low (est., not measured) | Autocomplete only "respirazione risonante o coerente"; it.wikipedia, ixcoach, neurae | idea |

## nl research (2026-12-02, `/seo write --lang nl`)

Native seed terms, searched in Dutch on google.nl (`hl=nl`, `gl=nl`): hartcoherentie ademhaling; autocomplete for
"hartcoherentie" (oefening, training, ademhaling, app). Dutch and Flemish searchers say "hartcoherentie"; the app's name is
"Coherente ademhaling". Volumes were **not measured**. No People Also Ask box; "Mensen zoeken ook naar" captured.

What the Dutch SERP looks like: gezondheid.be, gezondheidenwetenschap.be, practice pages (ademregie.nl, psyned.nl,
fysio-instituut.nl, blijvenademen.be), a YouTube exercise. Sources split equal phases vs 4 in / 6 out; nobody explains 5,5.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| hartcoherentie ademhaling | nl | technique | how-to / definition | med (est., not measured) | Flemish and Dutch practice pages plus gezondheid.be; none explains 5,5. Fit: the 5.5 s default decision | published 2026-12-02 → /nl/hartcoherentie-ademhaling (judge 85) |
| hartcoherentie oefening | nl | technique | how-to / video | med (est., not measured) | Autocomplete pulls YouTube and "4 6 uit" videos | idea |
| hartcoherentie hoeveel ademhalingen per minuut | nl | explainer | definition | low (est., not measured) | Covered by the page's FAQ; thin results | idea |
| hartcoherentie oefeningen 4 6 | nl | technique | how-to | low (est., not measured) | 4 in / 6 out tail: Coherente ademhaling cannot do it, Verlengde uitademing can | idea |
| hartcoherentie app | nl | technique | product-page | low-med (est., not measured) | Belongs to the /nl home | idea |

## tr research (2026-12-02, `/seo write --lang tr`)

Native seed terms, searched in Turkish on google.com.tr (`hl=tr`, `gl=tr`): koherent nefes, uyumlu nefes, tutarlı nefes,
rezonans nefesi. The names vary; "uyumlu nefes" is the app's own. Volumes were **not measured**. No People Also Ask box.

What the Turkish SERP looks like: Instagram reels, machine-translated English pages (breathball, verywellmind), a YouTube
explainer (Ayurveda Enstitü), Medicana's listicle section (5 counts in, 5 out, "dakikada 5 nefes"), hospital pages. Thin
native supply; nobody explains 5,5.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| koherent nefes | tr | technique | how-to / definition | low-med (est., not measured) | Medicana's section, reels, machine-translated pages. Gap: Medicana's 5 counts give six a minute, not five. Fit: the 5.5 s default decision | published 2026-12-02 → /tr/koherent-nefes (judge 86) |
| uyumlu nefes | tr | technique | definition | low (est., not measured) | The app's name; on the web only as Medicana's gloss. Covered by the koherent nefes page | idea |
| rezonans nefesi | tr | explainer | definition | low (est., not measured) | Medicana's heading; a second page only as a personal-rate explainer, like /de/resonanzatmung | idea |
| dakikada 6 nefes | tr | explainer | definition | low-med (est., not measured) | Milliyet gallery with medical claims; weak fit for the site's claim rules | idea |
| tutarlı nefes | tr | technique | definition | low (est., not measured) | Seen only in one YouTube title; folds into koherent nefes | idea |

## ja research (2026-12-02, `/seo write --lang ja`)

Native seed terms, searched in Japanese on google.co.jp (`hl=ja`, `gl=jp`): コヒーレント呼吸 (the app's name), which Google
merges with the more common コヒーレンス呼吸; autocomplete for both forms. Volumes were **not measured**. No People Also Ask box.

What the Japanese SERP looks like: c2.care, a Yokohama clinic page, nikkei.com (a translated National Geographic piece),
brizzy.app, PDFs (mental-plus.jp, kgbenefit.jp), gassho.info, hitsuji-nemuru.com, ixcoach. Mostly framed as 自律神経を整える,
which the site cannot say; 5 s / 5 s or 6 s / 6 s; nobody explains 5.5.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| コヒーレンス呼吸法 やり方 | ja | technique | how-to | low-med (est., not measured) | Explainers, clinic pages and PDFs framed as 自律神経; none explains 5.5. Fit: the 5.5 s default decision | published 2026-12-02 → /ja/coherence-kokyuho (judge 89) |
| コヒーレント呼吸 / コヒーレント呼吸とは | ja | technique | definition | low (est., not measured) | Google merges it with コヒーレンス; the app's own name; covered by the same page | idea |
| コヒーレンス呼吸法 効果 | ja | explainer | informational (efficacy) | low-med (est., not measured) | Outcome-led SERP; risky under the causal-HRV and medical bans | idea |
| HRV呼吸法 アプリ | ja | technique | product-page | low (est., not measured) | Autocomplete; the アプリ variant belongs to the /ja home | idea |
| 共鳴呼吸法 | ja | explainer | definition | low (est., not measured) | Academic and biofeedback pages; a possible personal-rate explainer | idea |

## zh-Hant research (2026-12-02, `/seo write --lang zh-Hant`)

Native seed terms, searched in Traditional Chinese on google.com.tw (`hl=zh-TW`, `gl=tw`): 共振呼吸 (the app's name), 諧振式呼吸.
Autocomplete gives 諧振式呼吸 four refinements (好處, app, 法, 楊定一) and 共振呼吸 only spelling variants. Volumes were **not
measured**. No People Also Ask box.

What the Taiwanese SERP looks like: 康健雜誌 (楊定一's column and videos), tabn.org (台灣生理與神經回饋學會), A Day Magazine,
mtmptech, blogs with causal claims, Threads and Facebook posts, Google Play listings. Two names for one technique; nobody
explains why 5.5 as a default.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| 諧振式呼吸 | zh-Hant | technique | how-to / definition | med (est., not measured) | 康健 column and practice videos; no page explains 5.5 vs 6. Fit: the 5.5 s default decision | published 2026-12-02 → /zh-hant/xiezhenshi-huxi (judge 88) |
| 共振呼吸 | zh-Hant | technique | definition / product | low (est., not measured) | The app's name, already in the /zh-hant home title; do not target with an article | idea |
| 諧振式呼吸app | zh-Hant | technique | product-page | low (est., not measured) | Related search; belongs to the /zh-hant home | idea |
| 諧振式呼吸好處 | zh-Hant | explainer | definition | low-med (est., not measured) | Causal-claim SERP (自律神經); risky for the site's claim rules | idea |
| 共振頻率呼吸法 | zh-Hant | explainer | definition | low (est., not measured) | tabn.org biofeedback articles; a possible personal-rate explainer | idea |

## hi research (2026-12-02, `/seo write --lang hi`)

Native seed terms, searched in Hindi and Hinglish on google.co.in (`hl=hi`, `gl=in`): coherent breathing कैसे करें,
कोहेरेंट ब्रीदिंग (the app's name), सुसंगत श्वास. Devanagari input autocompletes to Latin-script suggestions only; the one
Hindi-explicit suggestion is "coherent breathing meaning in hindi". Volumes were **not measured**. No People Also Ask box.

What the Indian SERP looks like: every result is an English page machine-translated by Google (verywellmind,
choosingtherapy, heartmath, breathball, welltory and others) plus one Hindi YouTube video. Native Hindi supply is near zero;
one Hindi list page (physiotherapyhindi.in) covers the technique as a subsection.

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| coherent breathing कैसे करें | hi | technique | how-to | low (est., not measured) | Machine-translated English pages and one Hindi video; nobody explains 5.5. Fit: the 5.5 s default decision | published 2026-12-02 → /hi/coherent-breathing-kaise-kare (judge 86) |
| coherent breathing meaning in hindi | hi | explainer | definition | low-med (est., not measured) | The only Hindi-explicit suggestion; covered by the first H2 and FAQ 2 of the same page | idea |
| box breathing kaise kare | hi | technique | how-to | med (est., not measured) | Top suggestion for "box breathing kaise"; also "box breathing in hindi", "बॉक्स ब्रीदिंग क्या है". Strongest next hi page | idea |
| 4 7 8 breathing in hindi | hi | technique | how-to / definition | low-med (est., not measured) | "benefits in hindi" tail carries causal-claim risk | idea |
| coherent breathing 5 seconds | hi | technique | how-to | low (est., not measured) | Same intent as the live page; no second URL | idea |

## Cross-site research (2026-12-29, `/seo research`)

Sources: Search Console and Bing to 2026-12-28, Google autocomplete per locale, one US web search per shortlisted keyword (local rank order is not verified).

What the data says: broad technique terms are out of reach for now. /de/kohaerentes-atmen gets 264 impressions in 28 days at position 77; nl sits near 87 and it at 96. That is an authority problem, so more pages on those terms won't fix it. Narrow queries do reach page one: "5.5 breathing app" is at 5.6, seen from about 20 countries. The ja, hi and zh-Hant pages sit at 4 to 18 on very little data (5 to 17 impressions each).

| keyword | Locale | cluster | intent | volume (estimated) | competition note | status |
|---|---|---|---|---|---|---|
| 478呼吸法做幾次 | zh-Hant | technique explainers | definition | autocomplete, exact phrase | TVBS, LINE Today, edh.tw: health news that disagrees (four cycles twice a day vs 3 to 5 repeats). Fit: the open question of our 16-round default against the app's own "four to eight cycles" | idea (first pick) |
| box breathing kaise kare | hi | technique | how-to | autocomplete: 3, plus 7 for `box breathing in hindi` | US web search returned English pages only (WebMD, Healthline, Zee News, Apollo). Already in the hi backlog; evidence renewed | idea (second pick) |
| ボックス呼吸法 | ja | technique | how-to | autocomplete: 6, incl. アプリ and やり方 | Lifehacker Japan, Business Insider Japan, App Store listings. Fit: "I fixed box at 4-4-4-4". Skip the 効果 angle (claim rules) | idea (third pick) |
| 4-7-8 breathing how many cycles / times a day | en | technique explainers | definition | autocomplete: 10 | Cleveland Clinic, WebMD, Healthline, University of Arizona. Partly answered in FAQs on both 4-7-8 pages | idea: only if /how-long-to-do-box-breathing (same shape) has impressions by 2027-02-01 |
| 5.5 breathing timer / 5.5 second breathing | en | technique | tool / definition | autocomplete: 10 for `5.5 breathing` | SERP not read | idea: input for the next refresh of /coherent-breathing-app (cooldown now), no new page |
| kutu nefesi nasıl yapılır | tr | technique | how-to | autocomplete: 8 for `kutu nefesi` | SERP not read | idea: wait until /tr/koherent-nefes is indexed |
| resperate app / alternative | en | n/a | product | autocomplete | A blood-pressure device: medical intent | rejected (claim rules) |
