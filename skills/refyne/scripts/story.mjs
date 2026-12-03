#!/usr/bin/env node
// Refyne story: makes a short square video that cross-fades from the before
// screen to the after screen. Total length is about 6 seconds.
// Usage: node story.mjs <before-url-or-file> <after-url-or-file> <out.mp4>
// Needs Playwright (see snapshot.mjs) and ffmpeg on PATH.

import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { loadPlaywright, takeShot, toUrl } from './snapshot.mjs';

export const STORY = {
  size: 1080,        // square video
  holdBefore: 3,     // seconds the before screen stays
  holdAfter: 4,      // seconds the after screen stays (includes the fade in)
  fade: 1,           // cross-fade length in seconds
  fps: 30,
};

export function ffmpegArgs(beforePng, afterPng, outMp4) {
  const { size, holdBefore, holdAfter, fade, fps } = STORY;
  const offset = holdBefore; // the fade starts when the before screen ends
  return [
    '-y',
    '-loop', '1', '-t', String(holdBefore), '-i', beforePng,
    '-loop', '1', '-t', String(holdAfter), '-i', afterPng,
    '-filter_complex',
    `[0:v]scale=${size}:${size},setsar=1[a];[1:v]scale=${size}:${size},setsar=1[b];` +
      `[a][b]xfade=transition=fade:duration=${fade}:offset=${offset},format=yuv420p[v]`,
    '-map', '[v]',
    '-r', String(fps),
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    outMp4,
  ];
}

function hasFfmpeg() {
  const r = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
  return r.status === 0;
}

async function main(args) {
  const [before, after, out = 'refyne-story.mp4'] = args;
  if (!before || !after) {
    console.error('Usage: node story.mjs <before> <after> <out.mp4>');
    process.exitCode = 2;
    return;
  }
  if (!hasFfmpeg()) {
    console.error('ffmpeg was not found on PATH. Install it, then run again.');
    process.exitCode = 1;
    return;
  }

  const { chromium } = await loadPlaywright();
  const work = await mkdtemp(join(tmpdir(), 'refyne-'));
  const beforePng = join(work, 'before.png');
  const afterPng = join(work, 'after.png');
  const square = { width: STORY.size, height: STORY.size, isMobile: false, deviceScaleFactor: 1 };

  const browser = await chromium.launch();
  try {
    await takeShot(browser, toUrl(before), beforePng, square);
    await takeShot(browser, toUrl(after), afterPng, square);
  } finally {
    await browser.close();
  }

  const run = spawnSync('ffmpeg', ffmpegArgs(beforePng, afterPng, out), { stdio: 'inherit' });
  await rm(work, { recursive: true, force: true });
  if (run.status !== 0) {
    console.error('ffmpeg failed.');
    process.exitCode = 1;
    return;
  }
  console.log(`Saved ${out}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  });
}
