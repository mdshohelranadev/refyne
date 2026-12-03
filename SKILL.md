---
name: refyne
description: Polishes vibe-coded or template-looking UI into a considered, human-made design. Use when the user asks to refine, polish, clean up, or fix the look of a screen, page, dashboard, or landing page, or gives a URL to improve. Works for any language, including Bangla, English, and right-to-left scripts. Also use when the screen already looks fine and the user wants a light review.
---

# Refyne

Refyne makes a screen look like someone designed it on purpose. It does not add features, reorder sections, or invent content. It changes how things look and read.

## Pick a path

- **Polish:** the screen looks generic, over-decorated, or generated. Run all the steps below.
- **Already good:** the screen is fine. Say so, then suggest two or three small refinements. Do not redesign it.
- **Brief first:** the user wants a new design from nothing. Ask for a brief. Refyne only polishes what exists.
- **Dry run:** the user wants a report only. Run steps 1 and 2 and stop before any edit.

## Steps

1. **Audit.** Run `node <skill-dir>/tools/audit.mjs <path>` on the source. If the project has a `refyne.rules.json`, add `--rules refyne.rules.json`. Save a baseline with `--json > refyne-before.json`. For a live page, run `node <skill-dir>/tools/capture.mjs <url> <out-dir> --dark` and look at the screenshots, both light and dark, and at both widths. Read `guides/signs.md` for what each sign means.
2. **Read the product.** Say in one line what the product is and who uses it. Detect the language of the copy. Choose two or three plain words for how it should feel. Avoid "clean", "modern", "sleek", "premium". They describe nothing.
3. **Make a safe point.** If the project is a git repo, commit the current state first. Commit again after each pass, so any pass can be undone.
4. **Choose one moment.** Pick one place where detail lives: a real product view, a real photo, a real chart. Everything else stays quiet so that moment gets noticed.
5. **Fix in passes.** Finish one pass across the whole screen before starting the next.
   1. Spacing: use the scale in `guides/spacing-and-colour.md`. Things that belong together sit closer.
   2. Colour: one neutral ramp, three text roles (heading, body, muted), one accent used sparingly. Keep it readable in both light and dark.
   3. Words: say what the product does. Short labels, sentence case, no exclamation marks, no hype. Keep the copy in its own language. Do not translate it unless the user asks.
   4. Type: one family, a small set of sizes, weights 400 to 600. For Bangla, use a font with Bengali coverage and a line height of 1.6 to 1.8.
   5. Layout: keep the section order. Make the first screen a whole, with one main action. For RTL languages, follow `guides/mirrored-layouts.md`.
   6. Details: radius that nests, borders over shadows, muted meta text.
   7. Images: remove filler. Show something true about the product. See Visuals.
   8. Motion: remove looping and bouncing. Keep motion only where it explains a change.
6. **Check.** Save the result with `--json > refyne-after.json`. Check that the screen works at mobile width, that dark mode still reads, and that text contrast is enough. Confirm feature and section order match the original.
7. **Report.** Run `node <skill-dir>/tools/report.mjs refyne-before.json refyne-after.json > refyne-report.md`. Give the user the character, the main changes as a short list, the report, and anything that needs real content from them.

## Rules that always apply

- Keep the product's own identity: name, logo, and brand colours. Never recolour a logo.
- Do not add, remove, or invent facts, prices, testimonials, or metrics.
- Do not leave grey placeholder boxes in the design.
- Change presentation only. Do not change behaviour, routing, or data code.
- Keep the dark theme if the product has one, and polish both themes.
- Copy in Bangla or any other language should be checked by a native speaker before publishing.

## Visuals

- Prefer the product itself: a real screenshot, a real chart from real data, or a photo the user supplies.
- Generate an image only for a hero, an empty state, or onboarding, and only when the user asks. First run `node <skill-dir>/tools/imagine.mjs --prompt "..." --out <file>` without `--confirm`. Show the prompt and the cost. Add `--confirm` only after the user says yes.

## Short video (optional)

When the user wants a short post, run `node <skill-dir>/tools/reel.mjs <before> <after> <out.mp4>`. It makes a square video of about 6 seconds with a cross-fade. It needs Playwright and ffmpeg.

## Report format

Short. Three parts: the character, the changes, and what is still missing. No long essay.
