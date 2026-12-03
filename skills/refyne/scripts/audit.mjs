#!/usr/bin/env node
// Refyne audit: finds template-like, "AI-looking" signs in UI source files.
// Usage: node audit.mjs [path ...] [--json] [--strict]
// Exit code is 0 normally; with --strict it is 1 when anything is found.

import { readFile, readdir, stat } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

export const RULES = [
  {
    id: 'gradient',
    severity: 'high',
    label: 'Gradient background or text',
    test: /(linear|radial|conic)-gradient\s*\(|\bbg-gradient-to-|\bbg-linear-to-/,
  },
  {
    id: 'glow',
    severity: 'high',
    label: 'Glow or coloured shadow',
    test: /\b(drop-shadow|text-shadow)\b|\bshadow-(indigo|purple|pink|violet|fuchsia|blue|cyan|emerald|sky|rose)-\d{2,3}\b/,
  },
  {
    id: 'heavy-shadow',
    severity: 'medium',
    label: 'Large soft shadow, check it is needed',
    test: /box-shadow\s*:[^;]*\d{2,}px[^;]*(rgba?|hsla?)\(/,
  },
  {
    id: 'purple-palette',
    severity: 'high',
    label: 'Default AI purple or indigo palette',
    test: /#(6366f1|6d28d9|7c3aed|8b5cf6|9333ea|a855f7|c084fc|d946ef)\b|\b(indigo|violet|purple|fuchsia)-\d{2,3}\b/i,
  },
  {
    id: 'emoji',
    severity: 'high',
    label: 'Emoji in the interface',
    test: /\p{Extended_Pictographic}/u,
  },
  {
    id: 'exclamation',
    severity: 'medium',
    label: 'Exclamation mark in visible text',
    test: />[^<>{}\n]*![^<>{}\n]*</,
  },
  {
    id: 'hype',
    severity: 'medium',
    label: 'Hype word in copy',
    test: /\b(seamless|effortless|revolutionary|game-?changing|supercharge|cutting-edge|next-gen|unleash|stunning|magical|blazing|elevate your)\b/i,
  },
  {
    id: 'bounce',
    severity: 'medium',
    label: 'Looping or bouncy motion',
    test: /\banimate-(bounce|ping|pulse|spin)\b|animation\s*:[^;]*infinite|@keyframes\s+[\w-]*(bounce|float|wobble)/i,
  },
  {
    id: 'placeholder',
    severity: 'high',
    label: 'Placeholder image or lorem text',
    test: /placeholder\.(com|co|svg)|picsum\.photos|via\.placeholder|lorem ipsum|src=["']#["']/i,
  },
];

export const SCAN_EXT = new Set([
  '.html', '.htm', '.css', '.scss', '.jsx', '.tsx', '.js', '.ts',
  '.vue', '.svelte', '.astro',
]);

const SKIP_DIRS = new Set([
  'node_modules', '.git', 'dist', 'build', '.next', 'out', 'coverage', '.svelte-kit',
]);

// Scan one text blob. Returns one finding per rule per matching line.
export function scanText(text, file = '(inline)') {
  const findings = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const rule of RULES) {
      if (rule.test.test(line)) {
        findings.push({
          file,
          line: index + 1,
          rule: rule.id,
          severity: rule.severity,
          label: rule.label,
          snippet: line.trim().slice(0, 140),
        });
      }
    }
  });
  return findings;
}

// List every scannable file under a path (a file is returned as-is).
export async function listFiles(path) {
  const info = await stat(path);
  if (info.isFile()) return [path];
  const files = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const full = join(path, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) files.push(...(await listFiles(full)));
    } else if (SCAN_EXT.has(extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

export async function scanPaths(paths) {
  const findings = [];
  let scanned = 0;
  for (const p of paths) {
    for (const file of await listFiles(p)) {
      const text = await readFile(file, 'utf8');
      scanned += 1;
      findings.push(...scanText(text, relative(process.cwd(), file) || file));
    }
  }
  return { scanned, findings };
}

function summarise(findings) {
  const counts = {};
  for (const f of findings) counts[f.rule] = (counts[f.rule] ?? 0) + 1;
  return counts;
}

async function main(argv) {
  const json = argv.includes('--json');
  const strict = argv.includes('--strict');
  const paths = argv.filter((a) => !a.startsWith('--'));
  const { scanned, findings } = await scanPaths(paths.length ? paths : ['.']);

  if (json) {
    console.log(JSON.stringify({ scanned, findings, counts: summarise(findings) }, null, 2));
  } else {
    for (const f of findings) {
      console.log(`${f.file}:${f.line}  [${f.severity}] ${f.label}`);
      console.log(`    ${f.snippet}`);
    }
    console.log(`\nScanned ${scanned} file(s), ${findings.length} sign(s) found.`);
    const counts = summarise(findings);
    for (const [rule, n] of Object.entries(counts)) console.log(`  ${rule}: ${n}`);
  }
  if (strict && findings.length > 0) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(err.message);
    process.exitCode = 2;
  });
}
