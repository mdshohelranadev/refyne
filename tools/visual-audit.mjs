#!/usr/bin/env node
// Refyne visual-audit: looks at how a page actually renders, not just its source.
// Usage: node visual-audit.mjs <url-or-html-file> [--json] [--widths 390,768,1440]
// Counts sections, cards, headings, images without alt text, and checks for
// horizontal overflow at each width. Needs Playwright and its Chromium:
//   npm i -D playwright && npx playwright install chromium
// If Playwright is missing, it exits with a clear message instead of a crash.

import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadPlaywright, toUrl } from './capture.mjs';

export const DEFAULT_WIDTHS = [390, 768, 1440];

// What one viewport sees, measured in the browser.
async function measureViewport(page, width) {
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(300);
  return page.evaluate((w) => {
    const byClass = (re) =>
      [...document.querySelectorAll('[class]')].filter((el) => re.test(el.className || '')).length;
    const fonts = new Set();
    const colours = new Set();
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.fontSize) fonts.add(cs.fontSize);
      if (cs.color) colours.add(cs.color);
      if (fonts.size > 40 || colours.size > 40) break;
    }
    const imgs = [...document.querySelectorAll('img')];
    return {
      width: w,
      sections: document.querySelectorAll('section, article, main > div').length,
      cards: byClass(/card/i),
      headings: {
        h1: document.querySelectorAll('h1').length,
        h2: document.querySelectorAll('h2').length,
      },
      images: imgs.length,
      imagesWithoutAlt: imgs.filter((img) => !img.getAttribute('alt')).length,
      buttons: document.querySelectorAll('button, a[role="button"]').length,
      links: document.querySelectorAll('a[href]').length,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      maxFontSize: [...fonts].map((f) => parseFloat(f)).sort((a, b) => b - a)[0] ?? 0,
      distinctFontSizes: fonts.size,
      distinctColours: colours.size,
    };
  }, width);
}

// Render the target at each width and return the measurements as JSON.
export async function visualAudit(target, { widths = DEFAULT_WIDTHS } = {}) {
  const { chromium } = await loadPlaywright();
  const url = toUrl(target);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(400);
    const viewports = [];
    for (const width of widths) {
      viewports.push(await measureViewport(page, width));
    }
    return { url, viewports };
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argv = process.argv.slice(2);
  const json = argv.includes('--json');
  const wi = argv.indexOf('--widths');
  const widths = wi >= 0
    ? argv[wi + 1].split(',').map((w) => parseInt(w, 10)).filter((w) => w > 0)
    : DEFAULT_WIDTHS;
  const [target] = argv.filter((a, i) => !a.startsWith('--') && !(wi >= 0 && i === wi + 1));
  if (!target) {
    console.error('Usage: node visual-audit.mjs <url-or-html-file> [--json] [--widths 390,768,1440]');
    process.exitCode = 2;
  } else {
    try {
      const result = await visualAudit(target, { widths });
      if (json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(`Visual audit: ${result.url}`);
        for (const v of result.viewports) {
          console.log(`\n${v.width}px — sections: ${v.sections}, cards: ${v.cards}, ` +
            `h1: ${v.headings.h1}, h2: ${v.headings.h2}, images: ${v.images} (${v.imagesWithoutAlt} without alt), ` +
            `buttons: ${v.buttons}`);
          console.log(`  horizontal overflow: ${v.overflowX ? 'YES — fix this' : 'no'}` +
            `  font sizes: ${v.distinctFontSizes} distinct, largest ${v.maxFontSize}px` +
            `  colours: ${v.distinctColours} distinct`);
        }
      }
    } catch (err) {
      console.error(err.message);
      process.exitCode = 1;
    }
  }
}
