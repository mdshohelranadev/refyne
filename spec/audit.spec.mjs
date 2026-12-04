import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  scanText, scanPaths, scanCounts, detectLanguage, detectIndustry,
} from '../tools/audit.mjs';
import { toUrl } from '../tools/capture.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const ids = (findings) => findings.map((f) => f.rule);

test('flags gradients', () => {
  assert.ok(ids(scanText('background: linear-gradient(90deg, red, blue);')).includes('gradient'));
});

test('flags coloured glow and purple palette', () => {
  const found = ids(scanText('.a { text-shadow: 0 0 20px red; color: #7c3aed; }'));
  assert.ok(found.includes('glow'));
  assert.ok(found.includes('purple-palette'));
});

test('flags emoji and exclamation marks in text', () => {
  const found = ids(scanText('<h1>🚀 Launch today!</h1>'));
  assert.ok(found.includes('emoji'));
  assert.ok(found.includes('exclamation'));
});

test('flags placeholder images and hype words', () => {
  const found = ids(scanText('<img src="https://via.placeholder.com/300"><p>Seamless flow</p>'));
  assert.ok(found.includes('placeholder'));
  assert.ok(found.includes('hype'));
});

test('flags glassmorphism', () => {
  const found = ids(scanText('.panel { backdrop-filter: blur(12px); background: rgba(255,255,255,.1); }'));
  assert.ok(found.includes('glassmorphism'));
  assert.ok(ids(scanText('<div class="bg-white/10 backdrop-blur-md">x</div>')).includes('glassmorphism'));
});

test('flags gradient text', () => {
  const found = ids(scanText('<h1 class="bg-clip-text text-transparent bg-gradient-to-r from-blue-500">Hi</h1>'));
  assert.ok(found.includes('gradient-text'));
});

test('flags generic SaaS hero phrases and generic CTAs', () => {
  const found = ids(scanText('<h1>Welcome to the future of work</h1><button>Get started now</button>'));
  assert.ok(found.includes('generic-hero'));
  assert.ok(found.includes('generic-cta'));
});

test('flags decorative blobs and AI illustrations', () => {
  const found = ids(scanText('<div class="blob"></div><img src="undraw_team.svg" alt="ai-generated illustration">'));
  assert.ok(found.includes('decorative-blob'));
  assert.ok(found.includes('ai-illustration'));
});

test('flags rounded excess only when 3+ in one file', () => {
  const two = '<div class="rounded-3xl"></div>\n<div class="rounded-full"></div>';
  assert.ok(!ids(scanCounts(two)).includes('rounded-excess'));
  const three = `${two}\n<div class="rounded-3xl"></div>`;
  assert.ok(ids(scanCounts(three)).includes('rounded-excess'));
});

test('flags badge and pill excess only when 4+ in one file', () => {
  const three = '<span class="badge">a</span> <span class="badge">b</span> <span class="pill">c</span>';
  assert.ok(!ids(scanCounts(three)).includes('badge-pill-excess'));
  const four = `${three} <span class="badge">d</span>`;
  assert.ok(ids(scanCounts(four)).includes('badge-pill-excess'));
});

test('does not flag plain, quiet UI', () => {
  const clean = [
    '<h1>Invoices</h1>',
    '<p>Showing 24 of 120 invoices.</p>',
    '.btn { color: #111827; border: 1px solid #e4e4e7; box-shadow: 0 1px 2px rgba(0,0,0,.05); }',
  ].join('\n');
  assert.deepEqual(scanText(clean), []);
});

test('scanning the sample template finds several signs', async () => {
  const sample = join(here, '..', 'fixtures', 'template-page.html');
  const { scanned, findings } = await scanPaths([sample]);
  assert.equal(scanned, 1);
  const found = new Set(findings.map((f) => f.rule));
  for (const rule of ['gradient', 'emoji', 'exclamation', 'placeholder', 'bounce']) {
    assert.ok(found.has(rule), `expected ${rule}`);
  }
});

test('scanning the Bangla slop fixture finds gradient, emoji, hype-bn, placeholder', async () => {
  const sample = join(here, '..', 'fixtures', 'bangla-page.html');
  const { findings, language } = await scanPaths([sample]);
  assert.equal(language, 'bn');
  const found = new Set(findings.map((f) => f.rule));
  for (const rule of ['gradient', 'emoji', 'hype-bn', 'placeholder']) {
    assert.ok(found.has(rule), `expected ${rule}`);
  }
});

test('polished fixtures have no findings', async () => {
  for (const name of ['template-page-after.html', 'bangla-page-after.html']) {
    const { findings } = await scanPaths([join(here, '..', 'fixtures', name)]);
    assert.deepEqual(findings, [], `${name} should be clean`);
  }
});

test('detectLanguage finds Bangla script', () => {
  assert.equal(detectLanguage('অনলাইনে অর্ডার নিন'), 'bn');
  assert.equal(detectLanguage('Track invoices and get paid faster'), 'en');
  assert.equal(detectLanguage('Hello — অর্ডার করুন'), 'bn');
});

test('detectIndustry guesses from keywords', () => {
  assert.equal(detectIndustry('Add to cart and checkout now'), 'e-commerce');
  assert.equal(detectIndustry('Dashboard analytics and revenue chart'), 'dashboard');
  assert.equal(detectIndustry('Breaking news: latest headlines today'), 'news-portal');
  assert.equal(detectIndustry('Hello world, this is a page'), 'general');
});

test('toUrl keeps web URLs and turns paths into file URLs', () => {
  assert.equal(toUrl('https://example.com/a'), 'https://example.com/a');
  assert.match(toUrl('index.html'), /^file:\/\//);
});
