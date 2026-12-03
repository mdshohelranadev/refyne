import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scanText, rulesFromConfig, RULES } from '../tools/audit.mjs';
import { compare, toMarkdown } from '../tools/report.mjs';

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
