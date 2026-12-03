# Refyne

Refyne is a Claude skill that turns vibe-coded, template-looking UI into a considered design. It works for any website, in any language, and with any agent that can read Markdown and run Node.js. It keeps your features, section order, and real information, and changes only how the screen looks and reads.

## What it does

- **Audit.** Finds common signs of template-looking UI: gradients, glow, emoji, exclamation marks, hype words in English and Bangla, placeholder images, bouncing motion, and default purple palettes. Add your own banned words with a rules file.
- **Paths.** Polish a screen, leave a good screen alone with small suggestions, ask for a brief first, or run a dry-run report.
- **Passes.** Spacing, colour, words, type, layout, details, images, and motion, one pass at a time. Each pass can be a git commit, so any step can be undone.
- **Language.** Keeps copy in its own language. Bangla font and line height guidance. Right-to-left layout guide.
- **Capture.** Desktop and mobile screenshots, in light and dark, of a page or a URL.
- **Report.** Compares the audit before and after, and writes a Markdown report.
- **Visuals.** Prefers real product views and photos. Image generation is optional and asks before every paid call.
- **Short video.** A square before/after clip with a cross-fade.

## Install

The easiest way is the installer. It finds the skills folder of each agent it knows and copies Refyne there:

```bash
git clone https://github.com/mdshohelranadev/refyne
cd refyne
sh install.sh
```

To use one folder you choose:

```bash
sh install.sh /path/to/your/skills
```

Known folders: `~/.claude/skills` (Claude Code), `~/.agents/skills` (Codex), `~/.gemini/config/skills` (Antigravity). For any other agent, copy the `refyne` folder into its skills folder and ask it to follow `SKILL.md`.

### Optional tools

Capture and video need a browser and ffmpeg:

```bash
npm i -D playwright
npx playwright install chromium
# ffmpeg: install from your package manager, for example brew install ffmpeg
```

Node.js 18 or newer is required.

## Use

Ask in your own words:

```
Polish this screen with Refyne
Refine the hero of https://example.com
Refyne my Bangla landing page, keep the copy as it is
Refyne my landing page and make a short clip I can post
```

Or run the tools directly:

```bash
node tools/audit.mjs src/ --json > before.json
node tools/audit.mjs src/ --rules refyne.rules.json --strict
node tools/capture.mjs http://localhost:3000 shots/ --dark
node tools/report.mjs before.json after.json > report.md
node tools/reel.mjs before.html after.html reel.mp4
```

A rules file looks like this:

```json
{ "banned": ["ultimate", "best-in-class"] }
```

## Test

```bash
npm test
```

## Limits

- The audit reads patterns in source. It cannot judge taste, so a person should still review the design.
- Accessibility checks are limited to what the guides say. There is no automatic contrast check yet.
- Capture and video depend on the page loading in a browser.
- Image generation calls an endpoint you configure through `REFYNE_IMAGE_URL` and `REFYNE_IMAGE_KEY`. No provider keys are included.

## Support Refyne

Refyne is free and open source. If it helped you, you can support its development:

[Buy Me a Coffee — mdshohelra9](https://buymeacoffee.com/mdshohelra9)

## Hire me

Need help polishing your site? I offer professional UI polish as a service, using Refyne.

I turn AI-looking or template-like sites into a clean, professional, human-made design — without changing your features or content. All at an affordable price.

I also build any type of website — business, e-commerce, portfolio, landing page, blog, web application, and more.

Contact me at [codeghorstudio.com](https://codeghorstudio.com) to discuss your project and get a quote.

## License

MIT. See [LICENSE](LICENSE).
