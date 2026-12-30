import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const text = (page) =>
  readFileSync(new URL(page, dist), 'utf8').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const legal = (slug) => text(pages.find((p) => p === `${slug}.html` || p === `${slug}/index.html`));

test('the policy names AppsFlyer, what it gets, and the way out', () => {
  const policy = legal('privacy');
  for (const fact of [
    'AppsFlyer', 'Android advertising ID', 'IP address', 'Settings → Ad measurement',
    'European Economic Area, the United Kingdom or Switzerland',
    'Health Connect data, heart rate, mood and sessions are never sent to AppsFlyer',
  ]) assert.ok(policy.includes(fact), fact);
});

test('the policy covers the stress check and where its readings stay', () => {
  const policy = legal('privacy');
  for (const fact of ['Stress check (Apple Watch users only)', 'it is not a medical assessment', 'recorded by the same app']) assert.ok(policy.includes(fact), fact);
});

test('the policy covers support messages, Telegram included, and how to delete them', () => {
  const policy = legal('privacy');
  for (const fact of ['Messages to support', 'delivered to us through Telegram', 'up to 365 days', 'your conversation with support']) assert.ok(policy.includes(fact), fact);
});

test('the policy says what the feed shows', () => {
  assert.ok(legal('privacy').includes('technique and length, with your streak and your longest session or best hold'));
});

test('the policy says what the age range switches off and that we never get it', () => {
  const policy = legal('privacy');
  for (const fact of ['asks Apple or Google for your age range', 'We never receive the answer', 'on iPhone, in your own backup']) assert.ok(policy.includes(fact), fact);
});

test('the policy keeps no promise the Android app breaks', () => {
  const policy = legal('privacy');
  for (const promise of [
    'which Refresher never reads', 'We do not use advertising networks or ad-related SDKs',
    'There are no advertising networks', 'We do not sell, share, or disclose any user data to any party',
    'or the Android advertising ID)', 'We do not engage in cross-app or cross-site tracking.',
  ]) assert.ok(!policy.includes(promise), promise);
});

test('the deletion page says how to reach what AppsFlyer holds', () => {
  assert.match(legal('delete-account'), /AppsFlyer/);
});

test('no page promises an app without ad SDKs', () => {
  const sdk = /ad SDK|Werbe-SDK|SDK pubblicitari|SDK publicitari|SDK publicitaire|reklam SDK|विज्ञापन SDK|advertentie-SDK|рекламных SDK|廣告 SDK|SDKs de anúncios|広告SDK/i;
  assert.deepEqual(pages.filter((p) => sdk.test(text(p))), []);
});
