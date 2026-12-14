---
title: "Custom breathing pattern app: every phase in seconds"
slug: custom-breathing-pattern-app
keyword: custom breathing pattern app
cluster: pillar (the pacer), supporting product page
intent: product-page
serp_format: "SERP 2026-11-30 and re-checked 2026-12-14 (US, WebSearch): pure App Store listings (The Breathing App, Breathe: relax & focus, Breath Routine, BreathRPG, Paced Breathing, Breathe On, Awesome Breathing); no brand site with a written page. Format: product page with a short answer, the limits as a table, HowTo and FAQ, about 900-1,200 words."
angle: "Listings state features one line each. None explains why presets stay fixed while a builder exists, shows the session math, or separates a phase-by-phase pattern from a breaths-per-minute setting such as Apple's Breath Rate."
meta_description: "Set every inhale, hold, exhale and pause in seconds: 0.5 to 60, holds to 180. Refresher's Builder, its limits, and when a fixed preset fits better."
sources:
  - url: https://support.apple.com/guide/watch/apd371dfe3d7/watchos
    supports: "Mindfulness settings: 'Tap Breath Rate to change the number of breaths per minute'; Breathe animation grows for inhale, shrinks for exhale (fetched 2026-12-14)"
experience_used: "Decisions per technique: Box fixed at 4-4-4-4, 'a 3-5-3-5 box is something else'; 4-2-6-2 not a preset, left to Builder (Premium)"
product_facts_used:
  - "Builder: Premium only; a saved pattern is kept as a preset (existing page: Builder saves 4-2-6-2 as your own preset); block 1-8 phases (inhale, hold, exhale, pause), each 0.5-60 s, holds and pauses to 180 s; block repeats 1-20; preset 1-5 blocks; per-phase voice cue none/short/full/counted; 4-2-6-2 exists only through Builder"
  - "Box 4-4-4-4 and 4-7-8 phases fixed, rounds 1-200 free"
  - "Coherent pace slider 3-10 s per phase, 0.5 s steps, free for first 5 qualifying sessions then Premium"
  - "Wim Hof (site name Ice & Fire Power) breaths, speed, recovery, rounds, retention per round tunable; free first 5 qualifying sessions, then Premium"
  - "Five always-available techniques: box, 4-7-8, coherent, Wim Hof (Ice & Fire Power), timer"
  - "7-day free trial; never a price"
internal_links: [/4-2-6-2-breathing, /box-breathing-app, /coherent-breathing-app, /paced-breathing]
judge: "88 PASS (round 1) -> 88 PASS (round 2), 2026-12-14, fresh subagents; fixes applied"
status: published
---
---
import TechniqueLayout from '../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="custom-breathing-pattern-app"
  technique="builder"
  crumb="Custom breathing pattern app"
  query="custom breathing pattern app"
  title="Custom breathing pattern app: every phase in seconds"
  description="Set every inhale, hold, exhale and pause in seconds: 0.5 to 60, holds to 180. Refresher's Builder, its limits, and when a fixed preset fits better."
  lede="Half a second to three minutes per phase, up to eight phases a round. Builder is where Refresher keeps the patterns no preset ships with."
  answer="A custom breathing pattern app lets you set each phase yourself instead of picking a preset. In Refresher that's Builder: a block of one to eight phases (inhale, hold, exhale, pause), each 0.5 to 60 seconds, holds and pauses up to 180. A block repeats up to 20 times, and a pattern chains up to five blocks. Builder is Premium."
  sections={[
    {
      h2: 'What can you set in Builder?',
      paras: [
        "You set the order, the seconds and the repeats. You add phases in the order you want them, give each one a length, and choose how many times the block repeats. A second block can follow the first with a different pattern, so a slow warm-up and a main set fit in one session.",
        "Each phase also gets its own voice cue. You can leave it silent, pick a short cue, the full phrase, or the phrase with its seconds counted.",
      ],
      table: {
        caption: 'Builder limits in Refresher',
        head: ['Setting', 'Range'],
        rows: [
          ['Phases per block', '1 to 8 (inhale, hold, exhale, pause)'],
          ['Inhale or exhale length', '0.5 to 60 s'],
          ['Hold or pause length', '0.5 to 180 s'],
          ['Repeats per block', '1 to 20'],
          ['Blocks per pattern', '1 to 5'],
          ['Voice cue per phase', 'none, short, full, or counted'],
        ],
      },
    },
    {
      h2: 'Why aren\'t box and 4-7-8 adjustable?',
      paras: [
        "The presets keep their phases fixed on purpose. Box runs 4-4-4-4 and 4-7-8 runs 4, 7 and 8; on both, the only number you change is the round count, from 1 to 200.",
        "Some presets do move. Coherent breathing has one pace slider, 3 to 10 seconds per phase in half-second steps, and Ice & Fire Power lets you set its breaths, speed and holds. Both are free to adjust for your first five qualifying sessions, then Premium. Neither lets you add a phase.",
        "A preset is the better pick when the pattern has a name. If you want box, 4-7-8 or coherent breathing as written, the preset runs it with no numbers to enter and no Premium needed. Builder is for the pattern a teacher, a book or your own testing gave you in seconds, which no preset matches.",
      ],
      aside: [
        "I fixed box at 4-4-4-4 and left no slider for the phases, because the pattern is the technique. A 3-5-3-5 \"box\" is something else, and that's what Builder is for. 4-2-6-2 has no preset at all; I left it to Builder.",
      ],
    },
    {
      h2: 'How long is a custom session?',
      paras: [
        "Add up one round, then multiply. 4-2-6-2 is 14 seconds a round, so 20 repeats take 4:40. Put a block of four seconds in and six out, 12 times, in front of it, and the pattern runs 6:40: two minutes of warm-up, then the main set.",
        "With holds and pauses allowed up to three minutes each, Builder also covers long holds inside a pattern of your own, set phase by phase. Keep the holds to what feels easy, and stop if a pattern strains.",
      ],
    },
    {
      h2: 'Is a breaths-per-minute setting the same thing?',
      paras: [
        "No. Apple's Mindfulness app on Apple Watch lets you change the breath rate, the number of breaths per minute, and the animation grows for the inhale and shrinks for the exhale. That sets one pace for the whole breath.",
        "A phase-by-phase pattern is a different tool. Four seconds in and six out is 6 breaths a minute, and so is 5-5. A breaths-per-minute setting can't tell them apart, and a rate has no place for a hold. If you already know the seconds you want, you need the phases.",
      ],
    },
  ]}
  howTo={{
    name: 'How to build a custom breathing pattern in Refresher',
    description: 'One block, four phases, repeated. Builder needs Premium; the 7-day free trial covers it.',
    totalTime: 'PT5M',
    tools: ['Refresher on iPhone, with Premium or the 7-day free trial'],
    steps: [
      { name: 'Open Builder', text: 'Open Builder and start a new pattern.' },
      { name: 'Add the phases', text: 'Add inhale, hold, exhale and pause in your order, up to eight in a block.' },
      { name: 'Set each length', text: 'Give each phase its seconds, from 0.5 to 60, or up to 180 for a hold or pause.' },
      { name: 'Pick the cues', text: 'Choose a voice cue for each phase: none, short, full or counted.' },
      { name: 'Set the repeats and save', text: 'Repeat the block 1 to 20 times, add up to four more blocks if you want them, and save the pattern.' },
    ],
  }}
  faqs={[
    {
      q: 'Is there a free app to make my own breathing pattern?',
      a: "In Refresher, building your own pattern is Premium; the 7-day free trial covers it. Its free presets, box, 4-7-8, coherent and Ice & Fire Power, run without Premium, but box and 4-7-8 keep their phases fixed.",
    },
    {
      q: 'Can I set the hold length in box breathing?',
      a: "Not in the box preset: it stays 4-4-4-4 and only the round count changes. To run 4-6-4-6 or any other box-like pattern, build it in Builder with your own seconds.",
    },
    {
      q: 'How short can a phase be?',
      a: 'Half a second. Every phase in Builder runs from 0.5 seconds, in or out up to 60 seconds, holds and pauses up to 180.',
    },
    {
      q: 'Can a pattern change partway through?',
      a: 'Yes. A pattern holds up to five blocks, and each block has its own phases and repeat count, so a session can start slow and change pattern later.',
    },
    {
      q: 'Does the app count the seconds out loud?',
      a: 'If you want it to. Each phase has its own cue, and one option is the full phrase with its seconds counted. You can also leave any phase silent.',
    },
  ]}
  siblings={[
    { slug: '4-2-6-2-breathing', anchor: '4-2-6-2 breathing, a 14-second round you set in Builder' },
    { slug: 'box-breathing-app', anchor: 'Box breathing app, the fixed 4-4-4-4 preset' },
    { slug: 'coherent-breathing-app', anchor: 'Coherent breathing app, one pace slider from 3 to 10 seconds' },
    { slug: 'paced-breathing', anchor: 'Paced breathing, counted in breaths per minute' },
  ]}
  sources={[
    { url: 'https://support.apple.com/guide/watch/apd371dfe3d7/watchos', label: 'Apple Watch User Guide', supports: 'Mindfulness settings: "Tap Breath Rate to change the number of breaths per minute"; a Breathe session grows for the inhale and shrinks for the exhale (fetched 2026-12-14)' },
  ]}
  closeH2="Set the seconds once."
  closeP="Builder keeps your pattern as a preset in Refresher, with Premium and a 7-day free trial."
/>
