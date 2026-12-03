---
name: refyne
description: Polishes AI-looking, template-like UI into a considered, human-made design. Use when the user asks to refine, polish, clean up, or fix the look of a screen, page, dashboard, or landing page, or gives a URL to improve.
---

# Refyne

Refyne makes a screen look like someone designed it on purpose. It does not add features, reorder sections, or invent content. It changes how things look and read.

## When to use

- A screen looks generic, over-decorated, or obviously generated.
- The user gives a page, a component, or a live URL and asks for a visual cleanup.
- Do not use it to design something new from nothing. That needs a brief, not a polish.

## Steps

1. **Audit.** Run `node <skill-dir>/scripts/audit.mjs <path>` on the source. For a live page, run `node <skill-dir>/scripts/snapshot.mjs <url> <out-dir>` and look at the screenshots too. Read `references/signs.md` for what each sign means. List the findings with file and line.
2. **Read the product.** Say in one line what the product is and who uses it. Choose two or three plain words for how it should feel. Avoid "clean", "modern", "sleek", "premium". They describe nothing.
3. **Choose one moment.** Pick one place where detail lives: a real product view, a real photo, a real chart. Everything else stays quiet so that moment gets noticed.
4. **Fix in passes.** Finish one pass across the whole screen before starting the next.
   1. Spacing: use the scale in `references/tokens.md`. Things that belong together sit closer.
   2. Colour: one neutral ramp, three text roles (heading, body, muted), one accent used sparingly.
   3. Words: say what the product does. Short labels, sentence case, no exclamation marks, no hype.
   4. Type: one family, a small set of sizes, weights 400 to 600.
   5. Layout: keep the section order. Make the first screen a whole, with one main action.
   6. Details: radius that nests, borders over shadows, muted meta text.
   7. Images: remove filler. Show something true about the product. See Visuals.
   8. Motion: remove looping and bouncing. Keep motion only where it explains a change.
5. **Check.** Run the audit again. The result should have no gradients, no glow, no emoji in the interface, no placeholder images, and no numbers you invented. Feature and section order must match the original.
6. **Report.** Give the character, the main changes as a short list, and anything that needs real content from the user.

## Rules that always apply

- Keep the product's own identity: name, logo, and brand colours. Never recolour a logo.
- Do not add, remove, or invent facts, prices, testimonials, or metrics.
- Do not leave grey placeholder boxes in the design.
- Change presentation only. Do not change behaviour, routing, or data code.
- If the product has a dark theme, keep it and polish both themes.

## Visuals

- Prefer the product itself: a real screenshot, a real chart from real data, or a photo the user supplies.
- Generate an image only for a hero, an empty state, or onboarding, and only when the user asks for it. Run `node <skill-dir>/scripts/generate-image.mjs --prompt "..." --out <file>` first without `--confirm`. Show the prompt and the cost, and add `--confirm` only after the user says yes.

## Right-to-left and Bangla

Read `references/rtl.md` when the content is in an RTL language or the layout must mirror. For Bangla, pick a font with full Bengali coverage and give it enough line height.

## Story video (optional)

When the user wants a short post, run `node <skill-dir>/scripts/story.mjs <before> <after> <out.mp4>`. It makes a square video of about 6 seconds with a cross-fade. It needs Playwright and ffmpeg.

## Report format

Short. Three parts: the character, the changes, and what is still missing. No long essay.
