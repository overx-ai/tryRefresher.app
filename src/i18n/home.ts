import { TECHNIQUES } from '../app';
import type { Locale } from '../site-pages';
import { assertSameShape } from './shape';

type TechniqueKey = (typeof TECHNIQUES)[number]['key'];
type Access = (typeof TECHNIQUES)[number]['access'];

// Every visible string and schema text of the home page. Each locale is written natively
// from its own search research (seo/clusters.md), never translated from `en`; the shape is
// shared so a missing string fails the build.
export interface HomeStrings {
  title: string;
  description: string;
  meta: [label: string, value: string][];
  h1: string;
  lede: string;
  answer: string;
  trial: string;
  /** "Four in. Seven hold. Eight out." as [count, phase word] pairs. */
  spine: [count: string, phase: string][];
  spineAria: string;
  phases: { label: string; value: string; body: string }[];
  techniques: { lbl: string; h2: string; p: string };
  table: { technique: string; pattern: string; access: string; ratio: string; when: string };
  technique: Record<TechniqueKey, { name: string; pattern: string; when: string }>;
  access: Record<Access, string>;
  legend: { inhale: string; hold: string; exhale: string; pause: string; scale: string };
  /** Own-locale articles under the datasheet. Unused on `en`, which has its own reading list. */
  articlesLbl: string;
  evidence: { lbl: string; h2: string; p: string };
  panel: { readout: string; example: string; heartRate: string; pace: string; perMin: string; duration: string };
  claims: [head: string, rest: string][];
  noteBy: (developer: string, app: string) => string;
  note: string[];
  screens: { lbl: string; h2: string; shots: { alt: string; caption: string }[] };
  platforms: { lbl: string; h2: string; items: { label: string; title: string; body: string }[] };
  faq: { lbl: string; h2: string; items: { q: string; a: string }[] };
  close: { h2: string; p: string; fine: string };
  howTo: { name: string; description: string; tools: string[]; steps: { name: string; text: string }[] };
}

export const HOME_EN: HomeStrings = {
  title: 'Breathing pacer app, accurate to the second',
  description: 'A breathing pacer for iPhone, iPad and Apple Watch: box at 4-4-4-4, 4-7-8, coherent at 5.5 breaths per minute and Ice & Fire Power, each phase timed.',
  meta: [['Platform', 'iPhone · Watch · iPad'], ['Requires', 'iOS 18'], ['Health', 'HealthKit'], ['Trial', '7 days']],
  h1: 'A breathing pacer accurate to the second.',
  lede: 'Box at 4-4-4-4. 4-7-8. Coherent at 5.5 breaths per minute. Ice & Fire Power. Two minutes, and a number at the end.',
  answer: 'Refresher is a breathing pacer for iPhone, iPad and Apple Watch. It runs box breathing at 4-4-4-4, 4-7-8, coherent at a 5.5 second inhale and a 5.5 second exhale, Ice & Fire Power and five more. With an Apple Watch it brackets each session with a heart rate reading, and it writes your mindfulness minutes to Apple Health.',
  trial: '7-day free trial',
  spine: [['Four', 'in'], ['Seven', 'hold'], ['Eight', 'out']],
  spineAria: 'One breath cycle: inhale, hold, exhale, then the reading afterwards',
  phases: [
    { label: 'Inhale', value: '4s', body: 'The pacer expands. Nothing to read, nothing to count.' },
    { label: 'Hold', value: '7s', body: "Held exactly, every round. Fewer rounds if you'd rather; the seven seconds stay." },
    { label: 'Exhale', value: '8s', body: "The long phase. On 4-7-8 it's twice the inhale." },
    { label: 'Then', value: 'Reading', body: 'Heart rate before and after, kept in your history. Needs an Apple Watch.' },
  ],
  techniques: {
    lbl: 'The techniques',
    h2: 'What each pattern is for.',
    p: 'Eight of them run on a pacer that holds each phase exactly. Timer is a plain countdown with a bell. With an Apple Watch, every session is bracketed by a heart rate reading, and the minutes go to Apple Health. Five are there from the start. Three open up as you go, with one free try each. Premium adds Builder and the tuning: your own timings on coherent and extended exhale, and on Ice & Fire Power the breaths per round, their speed, every retention and the round count.',
  },
  table: { technique: 'Technique', pattern: 'Pattern', access: 'Access', ratio: 'Phase ratio', when: 'Reach for it when' },
  // English names, patterns and uses are the app facts themselves.
  technique: Object.fromEntries(
    TECHNIQUES.map(({ key, name, pattern, when }) => [key, { name, pattern, when }]),
  ) as HomeStrings['technique'],
  access: { Included: 'Included', '1 free try': '1 free try', Premium: 'Premium' },
  legend: { inhale: 'Inhale', hold: 'Hold', exhale: 'Exhale', pause: 'Pause', scale: 'Bars show relative phase length' },
  articlesLbl: 'Read more',
  evidence: {
    lbl: 'The number at the end',
    h2: 'Your heart rate, before and after.',
    p: 'With an Apple Watch on, a session opens with a reading and closes with another. Heart rate tracking is a switch in Settings, and it starts off. The delta is the point. It turns two minutes into something you can check.',
  },
  panel: { readout: 'Session readout', example: 'Example', heartRate: 'Heart rate · before → after', pace: 'Pace', perMin: 'br/min', duration: 'Duration' },
  claims: [
    ['Measured on Apple Watch.', "The delta lands on the completion screen and stays in your history. When there's no reading, the app shows nothing rather than a zero."],
    ['Your HRV alongside the days you practise.', "A 30-day trend, read from Apple Health. It's not a per-session number, and the reason is below."],
    ['Written to Apple Health.', 'Each session goes in as mindfulness minutes. Your history syncs through your own iCloud, not through us.'],
    ['No account needed.', 'Nothing to create and nothing to log into. No ads and no ad SDKs. Purchases are handled by Apple.'],
  ],
  noteBy: (developer, app) => `${developer}, developer of ${app}`,
  note: [
    "I refused to put a per-session HRV number on the completion screen. Two minutes of breathing can't produce one honestly, and the person who wants HRV is exactly the person who'd catch it. So you get a measured heart rate at both ends and a 30-day trend, with nothing invented in between.",
    "It's the same reason the app's completion screen isn't in the shots below. Its hero is a lotus, and a session running tells you more than a mood does.",
  ],
  screens: {
    lbl: 'The screens',
    h2: 'A session, the patterns, and what you have done.',
    shots: [
      { alt: 'A coherent breathing session running in Refresher, the pacer mid-inhale with the phase timer beneath it', caption: 'A session running' },
      { alt: 'The Refresher technique picker listing box breathing, 4-7-8, coherent, Ice & Fire Power and the rest with their patterns', caption: 'Every technique and its pattern' },
      { alt: 'Refresher statistics: streak, total practice hours and how sessions split across techniques', caption: 'What you have done so far' },
    ],
  },
  platforms: {
    lbl: 'Where it runs',
    h2: 'One app, four places.',
    items: [
      { label: 'iPhone', title: 'The instrument', body: 'Every technique, and a voice that counts each phase in your language. Or none at all.' },
      { label: 'Apple Watch', title: 'On the wrist', body: 'Once installed it runs a session and takes the heart rate reading without the phone in reach.' },
      { label: 'Lock Screen', title: 'Live Activities', body: 'The session stays visible while it runs. Widgets and Siri start the next one.' },
      { label: 'iPad', title: 'Full size', body: 'Universal, with the same history and the same numbers as the phone.' },
    ],
  },
  faq: {
    lbl: 'Questions',
    h2: 'What people ask before installing.',
    items: [
      { q: 'What is a breathing pacer?', a: 'A pacer sets the timing of each phase so you follow a rhythm instead of counting. Refresher expands and contracts a visual through inhale, hold, exhale and pause, on the exact timings you set. You watch it rather than tracking numbers in your head.' },
      { q: 'Which technique should I start with?', a: 'Box breathing at 4-4-4-4 if you want equal phases with a hold at both ends. 4-7-8 if you want the longest exhale of the fixed patterns. Coherent, at a 5.5 second inhale and a 5.5 second exhale, if you want one steady pace with no holds.' },
      { q: 'Do I need an Apple Watch?', a: 'Not for the pacer. You do need one for the heart rate reading and the HRV trend, because an iPhone has no heart rate sensor. Heart rate tracking is a separate switch in Settings and it stays off until you turn it on.' },
      { q: 'Is box breathing the same as square breathing?', a: 'Yes. Both name the same 4-4-4-4 pattern: four seconds in, four held, four out, four held. Refresher lists it as Box.' },
      { q: 'How long should a session be?', a: 'As long as you like. Two minutes is the span the app is built around. The shipped defaults run nearer five minutes, and you set the round count yourself on every technique.' },
    ],
  },
  close: {
    h2: 'Pick the pattern, not the mood.',
    p: "If you already know which technique you want, the app's job is to run it exactly and hand you a number afterwards. That's the whole product.",
    fine: '7-day free trial · No ads · No account',
  },
  howTo: {
    name: 'How to run a 4-7-8 breathing session with a pacer',
    description: 'Follow a paced 4-7-8 cycle: inhale for four seconds, hold for seven, exhale for eight, then read your heart rate.',
    tools: ['Refresher for iPhone', 'Apple Watch, for the heart rate reading'],
    steps: [
      { name: 'Inhale', text: "Breathe in for four seconds while the pacer expands. There's nothing to read and nothing to count." },
      { name: 'Hold', text: 'Hold for seven seconds. The app holds it exactly, every round. You choose how many rounds; the hold itself stays at seven.' },
      { name: 'Exhale', text: 'Breathe out for eight seconds. On 4-7-8 the exhale is twice the inhale.' },
      { name: 'Read the number', text: "Check your heart rate before and after the session. It's measured on Apple Watch and kept in your history." },
    ],
  },
};

const modules = import.meta.glob<{ default: HomeStrings }>('./home/*.ts', { eager: true });

// en lives here; every other locale is src/i18n/home/{locale}.ts.
export const homeStrings = (locale: Locale): HomeStrings => {
  if (locale === 'en') return HOME_EN;
  const m = modules[`./home/${locale}.ts`];
  if (!m) throw new Error(`Missing home strings: src/i18n/home/${locale}.ts`);
  assertSameShape(HOME_EN, m.default, `home/${locale}`);
  // Home.astro pairs these with a colour, a phase or a screenshot by index.
  const positional = (s: HomeStrings) => ({ spine: s.spine, phases: s.phases, 'screens.shots': s.screens.shots });
  const ref = positional(HOME_EN);
  for (const [name, list] of Object.entries(positional(m.default))) {
    const want = ref[name as keyof typeof ref].length;
    if (list.length !== want) throw new Error(`home/${locale}.${name} has ${list.length} entries, en has ${want}`);
  }
  return m.default;
};
