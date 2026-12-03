#!/usr/bin/env node
// Refyne image: asks an image endpoint you configure for one image.
// Usage: node generate-image.mjs --prompt "..." --out hero.png [--size 1600x900] [--confirm]
// Env: REFYNE_IMAGE_URL (POST endpoint), REFYNE_IMAGE_KEY (bearer token).
// Without --confirm it only prints the prompt, so the user can approve it first.

import { writeFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const prompt = value('--prompt');
const out = value('--out') ?? 'refyne-image.png';
const size = value('--size') ?? '1600x900';

if (!prompt) {
  console.error('Usage: node generate-image.mjs --prompt "..." --out file.png [--size 1600x900] [--confirm]');
  process.exit(2);
}

console.log(`Prompt:\n${prompt}\n`);
if (!flag('--confirm')) {
  console.log('Dry run: nothing was sent. Add --confirm once the user has approved this prompt and the cost.');
  process.exit(0);
}

const url = process.env.REFYNE_IMAGE_URL;
const key = process.env.REFYNE_IMAGE_KEY;
if (!url || !key) {
  console.error('Set REFYNE_IMAGE_URL and REFYNE_IMAGE_KEY first.');
  process.exit(2);
}

const res = await fetch(url, {
  method: 'POST',
  headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
  body: JSON.stringify({ prompt, size }),
});
if (!res.ok) {
  console.error(`Image request failed: ${res.status} ${await res.text()}`);
  process.exit(1);
}

let buffer;
if ((res.headers.get('content-type') ?? '').startsWith('image/')) {
  buffer = Buffer.from(await res.arrayBuffer());
} else {
  const json = await res.json();
  const b64 = json.image ?? json.b64_json ?? json.data?.[0]?.b64_json;
  if (!b64) {
    console.error('The response had no image in it.');
    process.exit(1);
  }
  buffer = Buffer.from(b64, 'base64');
}

await writeFile(out, buffer);
console.log(`Saved ${out}`);
