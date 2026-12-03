#!/usr/bin/env node
// Refyne capture: screenshots a page at desktop and mobile widths.
// Usage: node capture.mjs <url-or-html-file> <out-dir> [--dark]
// --dark also captures the dark colour scheme.
// Needs Playwright and its Chromium: npm i -D playwright && npx playwright install chromium

import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const VIEWPORTS = {
  desktop: { width: 1440, height: 900, isMobile: false, deviceScaleFactor: 2 },
  mobile: { width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 },
};

// Turns a URL or a local file path into a URL the browser can open.
export function toUrl(target) {
  if (/^(https?|file):\/\//i.test(target)) return target;
  return pathToFileURL(resolve(target)).href;
}

export async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    throw new Error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  }
}

// Opens one page and saves a screenshot. Motion is reduced so the shot is still.
export async function shoot(browser, url, file, viewport, colorScheme = 'light') {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    isMobile: viewport.isMobile,
    deviceScaleFactor: viewport.deviceScaleFactor,
    reducedMotion: 'reduce',
    colorScheme,
  });
  try {
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(400);
    await page.screenshot({ path: file, fullPage: false });
  } finally {
    await context.close();
  }
  return file;
}

async function main(argv) {
  const dark = argv.includes('--dark');
  const [target, outDir = 'refyne-capture'] = argv.filter((a) => !a.startsWith('--'));
  if (!target) {
    console.error('Usage: node capture.mjs <url-or-html-file> <out-dir> [--dark]');
    process.exitCode = 2;
    return;
  }
  const { chromium } = await loadPlaywright();
  await mkdir(outDir, { recursive: true });
  const themes = dark ? ['light', 'dark'] : ['light'];
  const browser = await chromium.launch();
  try {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
      for (const theme of themes) {
        const file = join(outDir, `${name}-${theme}.png`);
        await shoot(browser, toUrl(target), file, viewport, theme);
        console.log(`Saved ${file}`);
      }
    }
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  });
}
