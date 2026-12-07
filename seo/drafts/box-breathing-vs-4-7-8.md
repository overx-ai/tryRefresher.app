---
title: "Box breathing vs 4-7-8: a 16-second round against 19"
slug: box-breathing-vs-4-7-8
final_url: https://tryrefresher.app/box-breathing-vs-4-7-8
keyword: box breathing vs 4-7-8
locale: en
cluster: technique explainers
intent: comparison
serp_format: "Searched 2026-11-30 and 2026-12-07 (US): longevity.technology (2024, paywalled), sportskeeda, satyori, alar.my, loam, Tom's Guide, acibadem, WebMD and Cleveland Clinic single-technique pages. Listicle comparisons, 800-1,500 words, 'box for focus, 4-7-8 for sleep', sources disagree on panic, none shows both on one clock or the round arithmetic. Format: comparison table + which-for-whom + FAQ, ~1,000-1,300 words."
angle: "Put both patterns on one clock in seconds (16 s vs 19 s, 3.75 vs 3.16 breaths a minute, 50% vs 37% holding, exhale 1:1 vs 2:1), show that the same Cleveland Clinic author frames box around stress and 4-7-8 around sleep, and give a practical, non-medical split: box is silent and fits a desk, 4-7-8's whoosh and 7 s hold fit a chair or bed."
meta_description: "Box breathing vs 4-7-8, side by side: a 16-second round with two equal holds against a 19-second round with an exhale twice the inhale, and when each fits."
author: Yauheni Malashchytski
datePublished: 2026-12-07
sources:
  - url: https://health.clevelandclinic.org/box-breathing-benefits
    supports: "Dr. Melissa Young, 2021-08-17: inhale through the nose to four, hold four, exhale four, hold four; 'Repeat for three to four rounds'; 'one or two times a day'; 'employed by the United States Navy SEALs and by stressed-out people everywhere'; 'Stay at your comfort level... not straining'; quote 'Box breathing's simplicity is its greatest strength'. Sleep not mentioned."
  - url: https://health.clevelandclinic.org/4-7-8-breathing
    supports: "Dr. Melissa Young, 2022-09-06: nose in 4, hold 7, mouth out 8 'making a whooshing sound', tongue tip behind the two front teeth; four cycles in the steps, 'three cycles... twice a day'; associated with sleep; can be done lying in bed to fall asleep (also used on /4-7-8-breathing-for-sleep); 'a little bit of lightheadedness or shortness of breath', 'just a function of learning to breathe more slowly'; quote 'The counting and the ratio of your breath will stay the same, but you can readjust the pace to your comfort'."
experience_used:
  - "Box: 'I fixed box at 4-4-4-4 and left no slider for the phases. The pattern is the technique; a 3-5-3-5 \"box\" is something else. What you can change is the round count, 1 to 200, and the default is 18 because 18 x 16 s lands at 4:48'"
  - "4-7-8: 'Same decision: the ratio is the method, so the phases don't move. 16 rounds by default, which is 5:04. The in-app info text still says \"repeat for 4-8 cycles\"... I've left the default at 16 and the text as is until I decide which one is right.'"
product_facts_used:
  - "Box 4-4-4-4 (default 18 rounds, 4:48) and 4-7-8 4-7-8 (default 16 rounds, 5:04); rounds 1 to 200, free for everyone"
  - "Box, 4-7-8 and coherent are free from the start and never level-gated"
  - "customPhaseDurations is nil for every technique except coherent and extended exhale: only the round count is the user's on box and 4-7-8"
  - "A pacer timed to the second"
  - "Never a medical claim; no efficacy assertions in the site's voice"
  - "Videos box5 (box 4-4-4-4, 5:01, singing bowls) and p478_10 (4-7-8, 10:01, crystal bowl) from src/videos.ts"
internal_links:
  - /box-breathing-app
  - /4-7-8-breathing-app
  - /5-minute-box-breathing
  - /4-7-8-breathing-for-sleep
schema: "TechniqueLayout with `article`: Article (byline, datePublished), FAQPage from faqs, HowTo from howTo, BreadcrumbList, VideoObject for the embedded video. Canonical self."
status: draft
---

# Page source (Astro props; every string renders on the page, including the sources' `supports` text)

---
import TechniqueLayout from '../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="box-breathing-vs-4-7-8"
  technique="box"
  crumb="Box breathing vs 4-7-8"
  query="Box breathing vs 4-7-8"
  title="Box breathing vs 4-7-8: a 16-second round against 19"
  description="Box breathing vs 4-7-8, side by side: a 16-second round with two equal holds against a 19-second round with an exhale twice the inhale, and when each fits."
  article={{ datePublished: '2026-12-07' }}
  video={{ main: 'box5', more: 'p478_10' }}
  lede="Sixteen seconds against nineteen. Box breathing and 4-7-8 are both slow, fixed counts, and the difference is where the seconds go: box splits them evenly with a hold at both ends, 4-7-8 spends most of them on one hold and a long exhale."
  answer="Box breathing is four equal counts, in, hold, out, hold: 16 seconds a round. 4-7-8 is in for four, hold for seven and out through the mouth for eight: 19 seconds. Box is even and quiet, so it fits a desk. The Cleveland Clinic frames box around stress and 4-7-8 around sleep. 4-7-8's exhale is longer and audible."
  sections={[
    {
      h2: 'The two patterns on one clock',
      paras: [
        "Both patterns are written as counts, and both are slow. In seconds, box takes 16 a round, which is 3.75 breaths a minute. 4-7-8 takes 19, which is 3.16.",
        "The split is where they differ. Box spends half of every round holding, 4 seconds with the lungs full and 4 with them empty, and its exhale is exactly as long as its inhale. 4-7-8 has one hold, after the inhale, and spends 8 of its 19 seconds breathing out, so the exhale is twice the inhale.",
        "The mechanics differ too. The Cleveland Clinic's box page starts each round with an inhale through the nose and asks for nothing else from the mouth. Its 4-7-8 steps ask for the tip of the tongue behind the two front teeth and an exhale through the mouth with a whooshing sound. Both pages quote the same doctor, Dr. Melissa Young.",
      ],
      table: {
        caption: 'One round of each, counted in seconds. Breaths per minute is 60 divided by the round length.',
        head: ['', 'Box', '4-7-8'],
        rows: [
          ['Phases (s)', '4 in · 4 hold · 4 out · 4 hold', '4 in · 7 hold · 8 out'],
          ['One round', '16 s', '19 s'],
          ['Breaths per minute', '3.75', '3.16'],
          ['Time spent holding', '8 of 16 s (50%)', '7 of 19 s (37%)'],
          ['Exhale vs inhale', 'equal, 4 and 4', 'twice as long, 8 and 4'],
          ['How you breathe', 'in through the nose', 'in through the nose, out through the mouth with a whoosh'],
          ['Cleveland Clinic dose', '3 to 4 rounds, once or twice a day', '3 cycles, twice a day'],
          ['Refresher default', '18 rounds, 4:48', '16 rounds, 5:04'],
        ],
      },
    },
    {
      h2: 'Which one fits which moment',
      paras: [
        "The two Cleveland Clinic pages give them different jobs. Box breathing is about stress, a technique used \"by the United States Navy SEALs and by stressed-out people everywhere\". 4-7-8 is associated with sleep, and its page says you can do it lying in bed to fall asleep. Those are the sources' framings, and Refresher makes no medical claim about either.",
        "I split them by where I am. Box asks for no particular mouth position and no sound, so you can run a few rounds at a desk, in a meeting or in a queue without anyone noticing. 4-7-8's exhale is meant to be heard, and its seven-second hold is the longest hold in either pattern, so I'd keep it for a chair or a bed.",
        "If you're new to both, box is the easier count to keep. Four is four every time, and there's no ratio to remember. The Clinic's box page puts it in one line from Dr. Young: \"Box breathing's simplicity is its greatest strength.\"",
      ],
    },
    {
      h2: 'When the counts feel too long',
      paras: [
        "The 4-7-8 page says you may feel a little lightheaded or short of breath while you learn to breathe this slowly. The box page says to stay at your comfort level and not strain.",
        "The 4-7-8 page writes the numbers as counts and lets you readjust the pace: \"The counting and the ratio of your breath will stay the same, but you can readjust the pace to your comfort.\" Refresher counts seconds and keeps the phases fixed on both, so in the app the way to make a session easier is fewer rounds, not quicker ones.",
        "Fewer rounds is also closer to the sources. The Clinic's doses are short: 3 to 4 rounds of box is 48 to 64 seconds, and 3 cycles of 4-7-8 is 57 seconds. The app's defaults run about five minutes, and you can set either one lower.",
      ],
      aside: [
        "I fixed box at 4-4-4-4 and left no slider for the phases, because a 3-5-3-5 \"box\" is a different pattern. I made the same call for 4-7-8: the ratio is the method. What you change is the round count, 1 to 200.",
        "The default for box is 18 rounds because 18 times 16 seconds lands at 4:48, close to five minutes without pretending to be exactly five. 4-7-8 defaults to 16 rounds, 5:04. The app's own 4-7-8 info text still says four to eight cycles, and the default disagrees with it. I haven't settled which one is right.",
      ],
    },
  ]}
  howTo={{
    name: 'How to try box breathing and 4-7-8 back to back',
    description: 'Run four rounds of box at 4-4-4-4, then three rounds of 4-7-8, and notice which count you could keep up without effort. About two minutes of counting, plus a short rest between them.',
    totalTime: 'PT2M30S',
    tools: ['A timer, or Refresher on iPhone or iPad'],
    steps: [
      { name: 'Sit upright and breathe out fully', text: 'Empty the lungs once before the first count.' },
      { name: 'Box: inhale 4 s, hold 4 s, exhale 4 s, hold 4 s', seconds: 16, text: 'In through the nose, silent, the same four count on every phase. Do four rounds, 64 seconds.' },
      { name: 'Rest for a few normal breaths', text: 'Let the breath go back to its own rate before switching.' },
      { name: '4-7-8: inhale 4 s, hold 7 s, exhale 8 s', seconds: 19, text: 'Tongue tip behind the two front teeth, in through the nose, out through the mouth with a whoosh. Do three rounds, 57 seconds.' },
      { name: 'Compare the two', text: 'Pick the one whose count you held without straining, and use that one when it fits where you are.' },
    ],
  }}
  faqs={[
    {
      q: 'Is box breathing or 4-7-8 better?',
      a: "It depends on where you are. They differ in shape: box is four equal 4-second phases with a hold at both ends, and 4-7-8 has one long hold and an exhale twice the inhale. Box is easier to keep and silent. 4-7-8 is the one the Cleveland Clinic associates with sleep.",
    },
    {
      q: 'Which is better for sleep, box breathing or 4-7-8?',
      a: "4-7-8 is the one the Cleveland Clinic associates with sleep, and it says you can do it lying in bed to fall asleep. Its box breathing page talks about stress, not sleep.",
    },
    {
      q: 'How many breaths per minute is box breathing compared with 4-7-8?',
      a: "Box is a 16-second round, so 3.75 breaths a minute. 4-7-8 is a 19-second round, so 3.16 a minute. Five minutes holds 18.75 rounds of box or 15.8 of 4-7-8.",
    },
    {
      q: 'Can you do box breathing and 4-7-8 in the same session?',
      a: "Yes. A few rounds of each, with some normal breaths between them, is a quick way to feel the difference. Four rounds of box and three of 4-7-8 take about two minutes.",
    },
    {
      q: 'Is it normal to feel lightheaded doing 4-7-8?',
      a: "The Cleveland Clinic says a little lightheadedness or shortness of breath is just part of learning to breathe more slowly. Run fewer rounds with the same counts, and stop if it doesn't settle.",
    },
  ]}
  siblings={[
    { slug: 'box-breathing-app', anchor: 'Box breathing app, 4-4-4-4 with a round count you set' },
    { slug: '4-7-8-breathing-app', anchor: '4-7-8 breathing app, the 19-second round in the app' },
    { slug: '5-minute-box-breathing', anchor: '5 minute box breathing, a 5:01 session of 4-4-4-4 on video' },
    { slug: '4-7-8-breathing-for-sleep', anchor: '4-7-8 breathing for sleep, a 10:01 session of 4-7-8 on video' },
  ]}
  sources={[
    { url: 'https://health.clevelandclinic.org/box-breathing-benefits', supports: 'the box steps (inhale through the nose to four, hold four, exhale four, hold four), three to four rounds once or twice a day, the Navy SEALs and stress framing, staying at your comfort level without straining, and the line about simplicity (Dr. Melissa Young, fetched 2026-12-07)' },
    { url: 'https://health.clevelandclinic.org/4-7-8-breathing', supports: 'the 4-7-8 steps, tongue placement and the whooshing exhale through the mouth, three cycles twice a day, doing it lying in bed to fall asleep, its association with sleep, the line about readjusting the pace, and the note on lightheadedness (Dr. Melissa Young, fetched 2026-12-07)' },
  ]}
  closeH2="Try both counts back to back."
  closeP="Box and 4-7-8 are free in Refresher from the first session, with the round count yours to set, from one round to 200."
/>
