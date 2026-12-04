#!/usr/bin/env node
// Refyne contrast: WCAG contrast ratio between two colours.
// Usage: node contrast.mjs <foreground> <background> [--json]
// Colours are hex, #rgb or #rrggbb (the leading # is optional).
// AA needs 4.5:1 for normal text (3:1 for large text), AAA needs 7:1.

import { pathToFileURL } from 'node:url';

// Parse a hex colour into [r, g, b] (0-255). Throws on bad input.
export function parseHex(hex) {
  const h = String(hex).trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}$/.test(h) && !/^[0-9a-fA-F]{6}$/.test(h)) {
    throw new Error(`Not a hex colour: ${hex}`);
  }
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

// Relative luminance of an sRGB colour, 0 (black) to 1 (white).
export function luminance(hex) {
  const [r, g, b] = parseHex(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// WCAG contrast ratio, 1 (same colour) to 21 (black on white).
export function contrastRatio(fg, bg) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

// Full check: ratio plus AA (4.5:1 normal text) and AAA (7:1) verdicts.
export function checkContrast(fg, bg) {
  const ratio = contrastRatio(fg, bg);
  return {
    fg,
    bg,
    ratio: Math.round(ratio * 100) / 100,
    aa: ratio >= 4.5,
    aaLarge: ratio >= 3,
    aaa: ratio >= 7,
    pass: ratio >= 4.5,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argv = process.argv.slice(2);
  const json = argv.includes('--json');
  const [fg, bg] = argv.filter((a) => !a.startsWith('--'));
  if (!fg || !bg) {
    console.error('Usage: node contrast.mjs <foreground> <background> [--json]');
    process.exitCode = 2;
  } else {
    try {
      const result = checkContrast(fg, bg);
      if (json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(`${fg} on ${bg}: ${result.ratio}:1`);
        console.log(`  AA normal text (4.5:1): ${result.aa ? 'pass' : 'FAIL'}`);
        console.log(`  AA large text (3:1): ${result.aaLarge ? 'pass' : 'FAIL'}`);
        console.log(`  AAA (7:1): ${result.aaa ? 'pass' : 'FAIL'}`);
      }
      if (!result.pass) process.exitCode = 1;
    } catch (err) {
      console.error(err.message);
      process.exitCode = 2;
    }
  }
}
