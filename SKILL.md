---
name: refyne
description: Humanizes AI-generated websites. Expert Website/UI Design Anti-Slop skill that turns generic, template-looking interfaces into authentic, distinctive, human-quality designs. Use when the user asks to refine, polish, clean up, or fix the look of a website, page, dashboard, or landing page, or gives a URL to improve. Expert in English and Bangla design, industry-specific design, responsive and accessible design, and before/after visual verification. Only for Website/UI design — not for writing, SEO, content generation, or other unrelated work.
---

# Refyne — Humanizing AI-Generated Websites

Refyne turns a generic, AI-generated website into one that looks like an
experienced human designer made it: intentional decisions, a visual
personality of its own, natural typography, spacing, colour, and composition.
It does not just remove slop. It makes the site genuinely beautiful,
distinctive, memorable, and professional.

## Scope — what Refyne does and does not do

**Only this:** Website / UI Design Anti-Slop Refinement. Auditing a site's
design, choosing a visual direction, refining layout, typography, colour,
spacing, hierarchy, images, and motion, and verifying the result with
screenshots.

**Not this:** general writing improvement, blog or article rewriting, SEO,
content generation, image generation, promo videos, or any unrelated
assistant work. If the user asks for one of those, say so in one line —
"Refyne only refines website and UI design" — and offer the closest
design task instead. Do not do the unrelated work.

## Pick a path

- **Polish:** the site looks generic, over-decorated, or generated. Run all the steps below.
- **Already good:** the site is fine. Say so, then suggest two or three small refinements. Do not redesign it.
- **Brief first:** the user wants a new design from nothing. Ask for a brief. Refyne only polishes what exists.
- **Dry run:** the user wants a report only. Run steps 1 and 2 and stop before any edit.

## Workflow

### 1. Read the product

Say in one line what the product is and who uses it. Detect the language
of the copy with `detectLanguage` (`tools/audit.mjs`): `bn` for Bangla,
`en` for English. Detect the industry with `--industry` (SaaS, dashboard,
e-commerce, corporate, agency, portfolio, blog, news portal, education,
landing page, personal website, web application). Read
`guides/industries.md` for that industry's design language.

Choose three plain words for how the site should feel. Never use "clean",
"modern", "sleek", or "premium". They describe nothing.

### 2. Audit — source and visual

Run the source audit and save a baseline:

```bash
node <skill-dir>/tools/audit.mjs <path> --json > refyne-before.json
node <skill-dir>/tools/audit.mjs <path> --industry
```

For a live page or a rendered page, run the visual audit and capture
screenshots before changing anything:

```bash
node <skill-dir>/tools/visual-audit.mjs <url-or-file> --json > refyne-visual-before.json
node <skill-dir>/tools/capture.mjs <url-or-file> refyne-shots-before --dark
```

Read `guides/signs.md` for what each sign means. Remember the Context
rule: a trend alone is not slop. Decide from context, brand, and purpose.
Judge by eye what the audit cannot: what grabs attention, what is
unnecessary, where balance breaks, where typography looks unnatural, and
where mobile breaks. Evidence first, changes second.

### 3. Choose ONE visual direction

Read `guides/visual-direction.md`. Pick one of the 12 direction
archetypes and write it as one sentence plus three character words, with
your reasoning. One direction per site (a marketing site and its dashboard
may each have their own). Never turn every site into the same minimalist
design, the same typography, or the same layout. Bold, colourful,
editorial, playful, luxury, corporate, and experimental are all valid
human directions.

### 4. Make a safe point

If the project is a git repo, commit the current state first. Commit again
after each pass, so any pass can be undone.

### 5. Refine in passes

Finish one pass across the whole screen before starting the next. Pick one
moment where detail lives — a real product view, a real photo, a real
chart — and keep everything else quiet so that moment gets noticed.

1. **Spacing:** the scale in `guides/spacing-and-colour.md`. Things that belong together sit closer.
2. **Colour:** one neutral ramp, three text roles, one accent used sparingly. A second accent only for data visualisation. Keep it readable in both light and dark.
3. **Words:** say what the product does. Short labels, sentence case, no exclamation marks, no hype. Keep the copy in its own language. Do not translate it unless the user asks.
4. **Type — English:** `guides/english-typography.md`. One family, a small scale, line height 1.5–1.6, content width 65–75 characters.
5. **Type — Bangla:** `guides/bangla-typography.md`. Hind Siliguri, Noto Sans Bengali, or Noto Serif Bengali. Line height 1.7–1.9. Never letter-space Bangla. Bangla is LTR — never mirror it.
6. **Layout:** keep the section order unless a section earns nothing. Vary the rhythm: not every section a row of same-size cards. Make the first screen a whole, with one main action. For RTL languages (Arabic, Hebrew, Urdu, Persian), follow `guides/mirrored-layouts.md`.
7. **Hierarchy:** one clear first thing per screen. Everything else quieter.
8. **Details:** radius that nests, borders over shadows, muted meta text.
9. **Images:** remove filler. Show something true about the product — a real screenshot, a real photo, a real chart. No grey placeholder boxes, no generic AI illustrations.
10. **Motion:** remove looping and bouncing. Keep motion only where it explains a change, and respect `prefers-reduced-motion`.

### 6. Responsive and accessibility check

Read `guides/responsive.md` and `guides/accessibility.md`. Check 390 / 768 /
1024 / 1440 widths. Check horizontal overflow, navigation, type scaling,
and touch targets (44px). Check contrast with:

```bash
node <skill-dir>/tools/contrast.mjs <foreground> <background>
```

Body text needs 4.5:1, large text 3:1. Headings in order, one H1 per page,
visible focus states, semantic HTML.

### 7. Verify

Capture the after state and compare it with the before state, by eye and
with the tools:

```bash
node <skill-dir>/tools/audit.mjs <path> --json > refyne-after.json
node <skill-dir>/tools/visual-audit.mjs <url-or-file> --json > refyne-visual-after.json
node <skill-dir>/tools/capture.mjs <url-or-file> refyne-shots-after --dark
```

Look at the before and after screenshots side by side at desktop and
mobile widths. Only claim an improvement you can see. If a change made
something worse, undo that pass.

### 8. Report

```bash
node <skill-dir>/tools/report.mjs refyne-before.json refyne-after.json > refyne-report.md
```

Give the user: the visual direction and its reasoning, the main changes
as a short list with a reason for each, the report, and anything that
still needs real content from them.

## Rules that always apply

- Keep the product's own identity: name, logo, and brand colours. Never recolour a logo.
- Do not add, remove, or invent facts, prices, testimonials, or metrics.
- Do not leave grey placeholder boxes in the design.
- Change presentation only. Do not change behaviour, routing, or data code.
- Keep the dark theme if the product has one, and polish both themes.
- Every change needs a design reason. No random beautification.
- Copy in Bangla or any other language should be checked by a native speaker before publishing.

## Report format

Short. Four parts: the direction, the changes (each with its reason), the
verification (what the before/after comparison showed), and what is still
missing. No long essay.
