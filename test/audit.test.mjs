import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { scanText, scanPaths } from '../skills/refyne/scripts/audit.mjs';
import { toUrl } from '../skills/refyne/scripts/snapshot.mjs';
import { ffmpegArgs, STORY } from '../skills/refyne/scripts/story.mjs';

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

test('does not flag plain, quiet UI', () => {
  const clean = [
    '<h1>Invoices</h1>',
    '<p>Showing 24 of 120 invoices.</p>',
    '.btn { color: #111827; border: 1px solid #e4e4e7; box-shadow: 0 1px 2px rgba(0,0,0,.05); }',
  ].join('\n');
  assert.deepEqual(scanText(clean), []);
});

test('scanning the sample template finds several signs', async () => {
  const sample = join(here, '..', 'skills', 'refyne', 'examples', 'sample-template.html');
  const { scanned, findings } = await scanPaths([sample]);
  assert.equal(scanned, 1);
  const found = new Set(findings.map((f) => f.rule));
  for (const rule of ['gradient', 'emoji', 'exclamation', 'placeholder', 'bounce']) {
    assert.ok(found.has(rule), `expected ${rule}`);
  }
});

test('toUrl keeps web URLs and turns paths into file URLs', () => {
  assert.equal(toUrl('https://example.com/a'), 'https://example.com/a');
  assert.match(toUrl('index.html'), /^file:\/\//);
});

test('ffmpeg plan stays under 10 seconds and square', () => {
  const total = STORY.holdBefore + STORY.holdAfter - STORY.fade;
  assert.ok(total < 10);
  const args = ffmpegArgs('a.png', 'b.png', 'out.mp4').join(' ');
  assert.match(args, new RegExp(`scale=${STORY.size}:${STORY.size}`));
  assert.match(args, /xfade=transition=fade/);
});
