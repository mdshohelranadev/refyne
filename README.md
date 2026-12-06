# Refyne — Humanizing AI-Generated Websites

Refyne is a Claude Code skill for removing AI slop from websites and UI.
It is an expert Website / UI Design Anti-Slop skill: it turns generic,
AI-generated interfaces into authentic, distinctive, human-quality designs —
the kind that look like an experienced human designer made them, with
intentional decisions and a visual personality of their own.

Refyne works with Claude Code, Codex, and Google Antigravity, and with any
agent that can read Markdown and run Node.js. It works for any website, in
English, Bangla, and right-to-left scripts. It keeps your features, section
order, brand identity, and real information, and changes only how the
screen looks and reads — so an AI-generated website stops looking
AI-generated.

Website: https://mdshohelranadev.github.io/refyne/

## Before & After

![Refyne before and after: a template-like page with a purple gradient hero, emoji, and hype words, refined into a flat, clear, human-made design](docs/before-after.jpg)

The same page, before and after Refyne. Screenshots are from the sample
fixtures (`fixtures/template-page.html` and
`fixtures/template-page-after.html`) — run `node tools/capture.mjs` on
your own page to make your own.

## What it does

- **Audit.** Finds AI design slop in source: gradients, glassmorphism,
  glow, default purple palettes, emoji, hype words in English and Bangla,
  generic hero phrases, generic CTAs, decorative blobs, AI illustrations,
  bouncing motion, placeholder images, overused rounding, and badge
  excess. Add your own banned words with a rules file.
- **Visual audit.** Renders the page in a browser and measures what it
  actually looks like: sections, cards, headings, images without alt text,
  and horizontal overflow at mobile, tablet, and desktop widths.
- **Visual direction.** Chooses ONE direction per site from 12 archetypes
  (editorial, spec sheet, shopfront, workshop, ledger, gallery, classroom,
  noticeboard, counter, stage, field notes, instrument) — never the same
  minimalist template for every site.
- **Industry design.** 12 industries with distinct design languages: SaaS,
  Dashboard, E-commerce, Corporate, Agency, Portfolio, Blog, News Portal,
  Education, Landing Page, Personal Website, Web Applications.
- **English typography.** Pairing, scale, line height 1.5–1.6, hierarchy,
  65–75 character content width.
- **Bangla typography.** Hind Siliguri, Noto Sans Bengali, Noto Serif
  Bengali; line height 1.7–1.9; juktakkhor, kar-phala, mixed Bangla +
  English, numerals, mobile wrapping. Bangla is LTR — never mirrored.
- **Responsive + accessibility.** Breakpoints 390 / 768 / 1024 / 1440,
  overflow checks, 44px touch targets, WCAG contrast checking (4.5:1),
  focus states, semantic HTML.
- **Capture.** Desktop, tablet, and mobile screenshots, in light and dark,
  with an optional full-page flag — for before/after verification.
- **Report.** Compares the audit before and after, with visual and
  accessibility summaries, and writes a Markdown report.

## What it does NOT do

Refyne only refines website and UI design. It does not do general writing
improvement, blog or article rewriting, SEO, content generation, image
generation, or promo videos. If you ask for one of those, it will say so
and offer the closest design task instead.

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

Capture and visual audit need a browser:

```bash
npm i -D playwright
npx playwright install chromium
```

Node.js 18 or newer is required.

## Use

Ask in your own words:

```
Polish this screen with Refyne
Refine the hero of https://example.com
Refyne my Bangla landing page, keep the copy as it is
Refyne my dashboard — it looks like a generic template
```

Or run the tools directly:

```bash
node tools/audit.mjs src/ --json > before.json
node tools/audit.mjs src/ --industry
node tools/audit.mjs src/ --rules refyne.rules.json --strict
node tools/visual-audit.mjs http://localhost:3000 --json
node tools/capture.mjs http://localhost:3000 shots/ --dark --full
node tools/contrast.mjs "#18181b" "#ffffff"
node tools/report.mjs before.json after.json > report.md
```

A rules file looks like this:

```json
{ "banned": ["ultimate", "best-in-class"] }
```

## Guides

- `guides/signs.md` — 30 signs of AI design slop, with the Context rule
- `guides/visual-direction.md` — 12 direction archetypes, how to pick one
- `guides/english-typography.md` — pairing, scale, hierarchy, readability
- `guides/bangla-typography.md` — fonts, line height, juktakkhor, mixed text
- `guides/industries.md` — design language for 12 industries
- `guides/spacing-and-colour.md` — spacing scale, one-accent colour rule
- `guides/mirrored-layouts.md` — RTL layouts (Arabic, Hebrew, Urdu, Persian)
- `guides/accessibility.md` — contrast, focus, keyboard, touch targets
- `guides/responsive.md` — breakpoints, overflow, mobile checks

## Test

```bash
npm test
```

## Limits

- The audit reads patterns in source. It cannot judge taste, so a person should still review the design.
- Visual audit and capture depend on the page loading in a browser, and need Playwright installed.
- Contrast checking covers text on a solid background. It does not check text over images.
- Bangla copy should be checked by a native speaker before publishing.

## FAQ

**What is Refyne?**
Refyne is a free, open-source Claude Code skill that removes AI slop from
websites and UI design. It audits a site, picks a visual direction, and
refines it pass by pass until it looks human-designed.

**How do I install Refyne in Claude Code?**
Clone the repo and run `sh install.sh`, or copy the `refyne` folder into
`~/.claude/skills`. See [Install](#install).

**Does Refyne work for Bangla websites?**
Yes. Refyne has a dedicated Bangla typography guide — Hind Siliguri, Noto
Sans Bengali, Noto Serif Bengali, line height 1.7–1.9, juktakkhor, and
mixed Bangla + English text. Bangla is LTR and is never mirrored.

**Is Refyne the same as Unslop?**
No. Refyne is a separate skill, written from scratch by Md Shohel Rana.
It adds an automated audit tool, visual audit, WCAG contrast checking,
12 industry-specific design languages, and Bangla typography support.

**Can Refyne check my site before and after?**
Yes. Run `node tools/audit.mjs` before and after, capture screenshots
with `node tools/capture.mjs`, and compare with `node tools/report.mjs`.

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
