# Refyne

Refyne is a Claude skill that turns AI-looking, template-like UI into a considered, human-made design. It keeps your features, section order, and real information. It only changes how the screen looks and reads.

It works on dashboards, apps, and landing pages, in Next.js, React, Vue, Svelte, Tailwind, or plain HTML and CSS. It can also work on a live site when you give it a URL.

## What it does

- **Audit.** Finds the signs of template-like UI (gradients, glow, emoji, shouty copy, placeholder images, bouncing motion, default purple palettes) and shows where each one is.
- **Direction.** Sets a character for the product from what it is and who uses it.
- **Passes.** Fixes spacing, colour, words, type, layout, details, images, and motion, one pass at a time.
- **Visuals.** Prefers real product views and real photos. Image generation is optional, and it asks before every paid call.
- **Snapshots.** Takes desktop and mobile screenshots of a page or URL.
- **Story video.** Makes a short square video that cross-fades from the before screen to the after screen.
- **RTL and Bangla.** Guidance for right-to-left layouts and Bengali type.

## Install

As a Claude Code skill, copy the skill folder into your skills directory:

```bash
git clone https://github.com/mdshohelranadev/refyne
mkdir -p ~/.claude/skills && cp -r refyne/skills/refyne ~/.claude/skills/
```

For a single project, copy it into that project's `.claude/skills/` folder.

The scripts need Node.js 18 or newer. The snapshot and story scripts also need Playwright and ffmpeg:

```bash
npm i -D playwright
npx playwright install chromium
# ffmpeg: install from your package manager, for example: brew install ffmpeg
```

## Use

Ask in your own words:

```
Polish this screen with Refyne
Refine the hero of https://example.com
Refyne my landing page and make a short video I can post
```

Or run the scripts directly:

```bash
node skills/refyne/scripts/audit.mjs src/          # find the signs
node skills/refyne/scripts/snapshot.mjs http://localhost:3000 shots/
node skills/refyne/scripts/story.mjs before.html after.html story.mp4
```

Add `--strict` to `audit.mjs` to exit with code 1 when anything is found, which is useful in CI.

## Test

```bash
npm test
```

## Limits

- The audit looks at patterns in source code. It cannot judge taste, so the design passes still need a person's review.
- Story video and snapshots need a real browser and ffmpeg, and they depend on the page loading.
- Image generation calls an endpoint you configure. Refyne does not ship with any image provider keys.

## License

MIT. See [LICENSE](LICENSE).
