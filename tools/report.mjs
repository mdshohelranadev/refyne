#!/usr/bin/env node
// Refyne report: compares two audit results (from audit.mjs --json) as Markdown.
// Usage: node report.mjs before.json after.json > refyne-report.md

import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export function compare(before, after) {
  const names = new Set([...Object.keys(before.counts ?? {}), ...Object.keys(after.counts ?? {})]);
  const rows = [...names].sort().map((rule) => {
    const b = before.counts?.[rule] ?? 0;
    const a = after.counts?.[rule] ?? 0;
    return { rule, before: b, after: a, change: a - b };
  });
  return { before: before.findings?.length ?? 0, after: after.findings?.length ?? 0, rows };
}

export function toMarkdown(result) {
  const signed = (n) => (n > 0 ? `+${n}` : `${n}`);
  const lines = [
    '# Refyne report',
    '',
    `Signs found: ${result.before} before, ${result.after} after.`,
    '',
    '| Sign | Before | After | Change |',
    '| --- | ---: | ---: | ---: |',
  ];
  for (const r of result.rows) lines.push(`| ${r.rule} | ${r.before} | ${r.after} | ${signed(r.change)} |`);
  if (result.after > 0) {
    lines.push('', 'Some signs remain. Check them by hand. Some may be intentional.');
  }
  return lines.join('\n') + '\n';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [beforeFile, afterFile] = process.argv.slice(2);
  if (!beforeFile || !afterFile) {
    console.error('Usage: node report.mjs before.json after.json');
    process.exitCode = 2;
  } else {
    const before = JSON.parse(await readFile(beforeFile, 'utf8'));
    const after = JSON.parse(await readFile(afterFile, 'utf8'));
    process.stdout.write(toMarkdown(compare(before, after)));
  }
}
