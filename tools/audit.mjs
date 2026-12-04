#!/usr/bin/env node
// Refyne audit: finds AI-design-slop signs in website/UI source files.
// Usage: node audit.mjs [path ...] [--rules refyne.rules.json] [--json] [--strict] [--industry]
// --rules adds your own banned words. --strict exits with 1 when anything is found.
// --industry prints the detected industry for the scanned files.
// Line rules run per line. Count rules (rounded-excess, badge-pill-excess) run
// per file: they fire once when a pattern appears too many times in one file.

import { readFile, readdir, stat } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

// Bangla hype words. Word boundaries do not work for Bangla, so these match as plain text.
export const BANGLA_HYPE = ['বিপ্লবী', 'যুগান্তকারী', 'অভূতপূর্ব', 'অসাধারণ', 'সেরা', 'চমক'];

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const RULES = [
  {
    id: 'gradient',
    severity: 'high',
    label: 'Gradient background or text',
    test: /(linear|radial|conic)-gradient\s*\(|\bbg-gradient-to-|\bbg-linear-to-/,
  },
  {
    id: 'gradient-text',
    severity: 'high',
    label: 'Gradient text (bg-clip-text)',
    test: /bg-clip-text|text-transparent[^;{]*gradient|gradient[^;{]*bg-clip-text/,
  },
  {
    id: 'glassmorphism',
    severity: 'high',
    label: 'Glassmorphism (blurred translucent panel)',
    test: /backdrop-filter\s*:[^;]*blur|backdrop-blur|bg-(white|black|slate|gray|zinc|neutral|stone)\/(5|10|20)\b/,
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
    id: 'hype-bn',
    severity: 'medium',
    label: 'Hype word in Bangla copy',
    test: new RegExp(BANGLA_HYPE.map(escapeRegex).join('|')),
  },
  {
    id: 'generic-hero',
    severity: 'high',
    label: 'Generic SaaS hero phrase',
    test: /welcome to the future|unlock the power|all-in-one|the future of|everything you need in one place|one platform for everything/i,
  },
  {
    id: 'generic-cta',
    severity: 'medium',
    label: 'Generic hype call to action',
    test: /get started now|try it free today|sign up free today|start your free trial now|join now!|get started today!/i,
  },
  {
    id: 'decorative-blob',
    severity: 'medium',
    label: 'Decorative blob / blurred colour circle',
    test: /\bblob\b|blur-(2xl|3xl)|absolute[^>]*rounded-full[^>]*blur|rounded-full[^>]*blur-(2xl|3xl)/,
  },
  {
    id: 'ai-illustration',
    severity: 'medium',
    label: 'Generic AI / stock illustration placeholder',
    test: /undraw|ai-generated|generated illustration|placeholder illustration/i,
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

// Count rules: fire once per file when the pattern appears too often in one file.
// rounded-excess fires at 3+, badge-pill-excess at 4+. A single rounded card or
// a single badge is fine; repetition is the slop.
export const COUNT_RULES = [
  {
    id: 'rounded-excess',
    severity: 'medium',
    label: 'Overused large rounding (3+ very round elements in one file)',
    test: /rounded-(3xl|full)|\brounded-\[(2[4-9]|[3-9][0-9])px\]|border-radius\s*:\s*(2[4-9]|[3-9][0-9])px/g,
    threshold: 3,
  },
  {
    id: 'badge-pill-excess',
    severity: 'medium',
    label: 'Too many badges / pills in one file (4+)',
    test: /\b(badge|pill)\b/g,
    threshold: 4,
  },
];

// Count matches of a global regex in text.
export function countMatches(text, pattern) {
  const re = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`);
  return (text.match(re) ?? []).length;
}

// Line number (1-based) of the nth match of a global regex, or 1.
export function lineOfNthMatch(text, pattern, n) {
  const re = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`);
  let line = 1;
  let seen = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    seen += 1;
    if (seen === n) {
      line = text.slice(0, m.index).split('\n').length;
      return line;
    }
    if (m[0] === '') re.lastIndex += 1;
  }
  return line;
}

// Per-file count findings for one text blob.
export function scanCounts(text, file = '(inline)', rules = COUNT_RULES) {
  const findings = [];
  for (const rule of rules) {
    const n = countMatches(text, rule.test);
    if (n >= rule.threshold) {
      findings.push({
        file,
        line: lineOfNthMatch(text, rule.test, rule.threshold),
        rule: rule.id,
        severity: rule.severity,
        label: `${rule.label} — found ${n} times`,
        snippet: `${rule.id}: ${n} occurrences in this file`,
      });
    }
  }
  return findings;
}

// Turns a refyne.rules.json object into extra rules, for example { "banned": ["ultimate"] }.
export function rulesFromConfig(config = {}) {
  const banned = (config.banned ?? []).filter((w) => typeof w === 'string' && w.trim());
  if (banned.length === 0) return [];
  return [
    {
      id: 'banned-word',
      severity: 'high',
      label: 'Word banned by your rules file',
      test: new RegExp(banned.map(escapeRegex).join('|'), 'i'),
    },
  ];
}

export const SCAN_EXT = new Set([
  '.html', '.htm', '.css', '.scss', '.jsx', '.tsx', '.js', '.ts',
  '.vue', '.svelte', '.astro',
]);

const SKIP_DIRS = new Set([
  'node_modules', '.git', 'dist', 'build', '.next', 'out', 'coverage', '.svelte-kit',
]);

// Scan one text blob. Returns one finding per rule per matching line.
export function scanText(text, file = '(inline)', rules = RULES) {
  const findings = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const rule of rules) {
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

// Detect the copy language: 'bn' when Bengali script is present, else 'en'.
// Bangla is LTR — never treat it as RTL.
export function detectLanguage(text) {
  return /[\u0980-\u09FF]/.test(text) ? 'bn' : 'en';
}

// Keyword-based industry guess among the 12 supported industries.
// Returns the best match, or 'general' when nothing matches.
export const INDUSTRIES = [
  'saas', 'dashboard', 'e-commerce', 'corporate', 'agency', 'portfolio',
  'blog', 'news-portal', 'education', 'landing-page', 'personal', 'web-app',
];

const INDUSTRY_KEYWORDS = {
  'e-commerce': ['cart', 'checkout', 'add to cart', 'buy now', 'product', 'shop', 'order', 'price', '৳', '$'],
  dashboard: ['dashboard', 'analytics', 'metrics', 'admin panel', 'overview', 'chart', 'revenue'],
  saas: ['saas', 'subscription', 'pricing', 'teams', 'workflow', 'integration', 'workspace'],
  'news-portal': ['breaking news', 'latest news', 'headline', 'reporter', 'newspaper', 'সংবাদ', 'খবর'],
  blog: ['blog', 'article', 'author', 'read more', 'ব্লগ'],
  education: ['course', 'lesson', 'student', 'learn', 'curriculum', 'teacher', 'কোর্স', 'শিক্ষা'],
  portfolio: ['portfolio', 'my work', 'case study', 'projects', 'পোর্টফোলিও'],
  agency: ['agency', 'our services', 'clients', 'we design', 'এজেন্সি'],
  corporate: ['company', 'investors', 'careers', 'enterprise', 'about us', 'কোম্পানি'],
  'landing-page': ['landing', 'sign up', 'get started', 'hero'],
  personal: ['about me', 'resume', 'hire me', 'আমার সম্পর্কে'],
  'web-app': ['login', 'sign in', 'account', 'settings', 'log in'],
};

// A keyword counts only as a standalone token, not inside another word
// ("order" must not match "border-radius" in CSS).
function hasKeyword(lower, keyword) {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![A-Za-z0-9_-])${escaped}(?![A-Za-z0-9_-])`, 'i').test(lower);
}

export function detectIndustry(text) {
  const lower = text.toLowerCase();
  let best = 'general';
  let bestScore = 0;
  for (const [industry, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (hasKeyword(lower, kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = industry;
    }
  }
  return best;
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

export async function scanPaths(paths, rules = RULES) {
  const findings = [];
  let scanned = 0;
  let allText = '';
  for (const p of paths) {
    for (const file of await listFiles(p)) {
      const text = await readFile(file, 'utf8');
      scanned += 1;
      allText += `\n${text}`;
      const name = relative(process.cwd(), file) || file;
      findings.push(...scanText(text, name, rules));
      findings.push(...scanCounts(text, name));
    }
  }
  return { scanned, findings, language: detectLanguage(allText), industry: detectIndustry(allText) };
}

function summarise(findings) {
  const counts = {};
  for (const f of findings) counts[f.rule] = (counts[f.rule] ?? 0) + 1;
  return counts;
}

async function main(argv) {
  const json = argv.includes('--json');
  const strict = argv.includes('--strict');
  const showIndustry = argv.includes('--industry');
  const ri = argv.indexOf('--rules');
  const rulesFile = ri >= 0 ? argv[ri + 1] : null;
  const skipIndex = ri >= 0 ? ri + 1 : -1;
  const paths = argv.filter((a, i) => !a.startsWith('--') && i !== skipIndex);

  let rules = RULES;
  if (rulesFile) {
    const config = JSON.parse(await readFile(rulesFile, 'utf8'));
    rules = [...RULES, ...rulesFromConfig(config)];
  }

  const { scanned, findings, language, industry } = await scanPaths(paths.length ? paths : ['.'], rules);
  const counts = summarise(findings);

  if (json) {
    console.log(JSON.stringify({ scanned, findings, counts, language, industry }, null, 2));
  } else {
    for (const f of findings) {
      console.log(`${f.file}:${f.line}  [${f.severity}] ${f.label}`);
      console.log(`    ${f.snippet}`);
    }
    console.log(`\nScanned ${scanned} file(s), ${findings.length} sign(s) found.`);
    console.log(`Language: ${language}  Industry: ${industry}`);
    for (const [rule, n] of Object.entries(counts)) console.log(`  ${rule}: ${n}`);
  }
  if (showIndustry) console.log(`Industry: ${industry}`);
  if (strict && findings.length > 0) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(err.message);
    process.exitCode = 2;
  });
}
