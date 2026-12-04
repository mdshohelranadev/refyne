import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { scanText, rulesFromConfig, RULES } from '../tools/audit.mjs';
import { compare, toMarkdown } from '../tools/report.mjs';
import { luminance, contrastRatio, checkContrast } from '../tools/contrast.mjs';
import { VIEWPORTS } from '../tools/capture.mjs';
import { visualAudit } from '../tools/visual-audit.mjs';

test('flags Bangla hype words', () => {
  const found = scanText('<h2>বিপ্লবী সেবা</h2>').map((f) => f.rule);
  assert.ok(found.includes('hype-bn'));
});

test('custom banned words from a rules file are flagged', () => {
  const rules = [...RULES, ...rulesFromConfig({ banned: ['ultimate'] })];
  const found = scanText('<p>The ultimate tool</p>', 'x', rules).map((f) => f.rule);
  assert.ok(found.includes('banned-word'));
  assert.deepEqual(rulesFromConfig({}), []);
});

test('report compares before and after counts', () => {
  const before = { counts: { gradient: 2, emoji: 1 }, findings: [1, 2, 3] };
  const after = { counts: { emoji: 1 }, findings: [1] };
  const md = toMarkdown(compare(before, after));
  assert.match(md, /Signs found: 3 before, 1 after/);
  assert.match(md, /\| gradient \| 2 \| 0 \| -2 \|/);
  assert.match(md, /\| emoji \| 1 \| 1 \| 0 \|/);
});

test('report adds a visual and accessibility section when summaries are given', () => {
  const before = { counts: { gradient: 1 }, findings: [1] };
  const after = { counts: {}, findings: [] };
  const md = toMarkdown(compare(before, after, {
    visual: ['390px: no horizontal overflow'],
    a11y: ['Body text #18181b on #ffffff: 17.9:1, AA pass'],
  }));
  assert.match(md, /## Visual & accessibility/);
  assert.match(md, /no horizontal overflow/);
  assert.match(md, /AA pass/);
});

test('report without summaries has no visual section', () => {
  const md = toMarkdown(compare(
    { counts: {}, findings: [] },
    { counts: {}, findings: [] },
  ));
  assert.ok(!md.includes('Visual & accessibility'));
});

test('contrast: black on white is 21, same colour is 1', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21);
  assert.equal(contrastRatio('#ffffff', '#ffffff'), 1);
  assert.equal(luminance('#000000'), 0);
  assert.equal(luminance('#ffffff'), 1);
});

test('contrast: #rgb shorthand works', () => {
  assert.equal(contrastRatio('#000', '#fff'), 21);
  assert.equal(contrastRatio('18181b', 'ffffff'), contrastRatio('#18181b', '#ffffff'));
});

test('contrast: brand blue on white passes AA, light grey on white fails', () => {
  const blue = checkContrast('#0865FE', '#ffffff');
  assert.ok(blue.ratio > 4.5 && blue.ratio < 5.5, `expected 4.5-5.5, got ${blue.ratio}`);
  assert.equal(blue.aa, true);
  const grey = checkContrast('#a1a1aa', '#ffffff');
  assert.ok(grey.ratio < 4.5, `expected < 4.5, got ${grey.ratio}`);
  assert.equal(grey.aa, false);
  assert.equal(grey.pass, false);
});

test('capture viewports include desktop, tablet, and mobile', () => {
  assert.deepEqual(Object.keys(VIEWPORTS), ['desktop', 'tablet', 'mobile']);
  assert.equal(VIEWPORTS.tablet.width, 768);
  assert.equal(VIEWPORTS.tablet.height, 1024);
  assert.equal(VIEWPORTS.mobile.width, 390);
  assert.equal(VIEWPORTS.desktop.width, 1440);
});

test('visual audit fails clearly when Playwright is not installed', async (t) => {
  try {
    await import('playwright');
    t.skip('Playwright is installed on this machine');
  } catch {
    await assert.rejects(
      () => visualAudit('https://example.com'),
      /Playwright is not installed/,
    );
  }
});

test('visual audit measures a real page when Playwright is available', async () => {
  const here = dirname(fileURLToPath(import.meta.url));
  try {
    const result = await visualAudit(
      join(here, '..', 'fixtures', 'template-page.html'),
      { widths: [390, 1440] },
    );
    assert.equal(result.viewports.length, 2);
    assert.equal(result.viewports[0].width, 390);
    assert.equal(result.viewports[1].width, 1440);
    assert.equal(result.viewports[0].headings.h1, 1);
    assert.equal(result.viewports[0].imagesWithoutAlt, 1);
    assert.equal(result.viewports[0].overflowX, false);
  } catch (err) {
    // No Playwright on this machine: the clear error is the expected result.
    assert.match(err.message, /Playwright is not installed/);
  }
});
