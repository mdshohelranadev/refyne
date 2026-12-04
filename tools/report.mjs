#!/usr/bin/env node
// Refyne report: compares two audit results (from audit.mjs --json) as Markdown.
// Usage: node report.mjs before.json after.json [summary.json] > refyne-report.md
// summary.json is optional: { "visual": [...lines], "a11y": [...lines] } —
// visual / accessibility notes from visual-audit.mjs and contrast.mjs.
// Old two-file usage is unchanged.

import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Compare before/after audit results. summaries is optional:
// { visual: string[], a11y: string[] } — extra sections for the report.
export function compare(before, after, summaries = {}) {
  const names = new Set([...Object.keys(before.counts ?? {}), ...Object.keys(after.counts ?? {})]);
  const rows = [...names].sort().map((rule) => {
    const b = before.counts?.[rule] ?? 0;
    const a = after.counts?.[rule] ?? 0;
    return { rule, before: b, after: a, change: a - b };
  });
  const visual = summaries.visual ?? before.visual ?? [];
  const a11y = summaries.a11y ?? summaries.accessibility ?? before.a11y ?? [];
  return {
    before: before.findings?.length ?? 0,
    after: after.findings?.length ?? 0,
    rows,
    visual: Array.isArray(visual) ? visual : [visual],
    a11y: Array.isArray(a11y) ? a11y : [a11y],
  };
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
  const visual = (result.visual ?? []).filter(Boolean);
  const a11y = (result.a11y ?? []).filter(Boolean);
  if (visual.length > 0 || a11y.length > 0) {
    lines.push('', '## Visual & accessibility');
    if (visual.length > 0) {
      lines.push('', '### Visual');
      for (const v of visual) lines.push(`- ${v}`);
    }
    if (a11y.length > 0) {
      lines.push('', '### Accessibility');
      for (const a of a11y) lines.push(`- ${a}`);
    }
  }
  return lines.join('\n') + '\n';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [beforeFile, afterFile, summaryFile] = process.argv.slice(2);
  if (!beforeFile || !afterFile) {
    console.error('Usage: node report.mjs before.json after.json [summary.json]');
    process.exitCode = 2;
  } else {
    const before = JSON.parse(await readFile(beforeFile, 'utf8'));
    const after = JSON.parse(await readFile(afterFile, 'utf8'));
    const summaries = summaryFile ? JSON.parse(await readFile(summaryFile, 'utf8')) : {};
    process.stdout.write(toMarkdown(compare(before, after, summaries)));
  }
}
