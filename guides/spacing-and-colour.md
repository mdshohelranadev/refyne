# Starting tokens

Use these as a starting point. If the product already has its own tokens, keep them and map them onto these roles.

## Spacing (4px grid)

| Token | Value |
|-------|-------|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-6 | 24px |
| space-8 | 32px |
| space-12 | 48px |
| space-16 | 64px |

Rule: space inside a group is smaller than the space between groups.

## Colour

- **Neutral ramp (9 steps):** one grey family from near-white to near-black. Example: `#fafafa`, `#f4f4f5`, `#e4e4e7`, `#d4d4d8`, `#a1a1aa`, `#71717a`, `#52525b`, `#27272a`, `#18181b`.
- **Text roles:** heading (darkest), body (dark), muted (mid grey). Three only.
- **Accent:** one hue. Use it on the primary action, links, and one highlight. Check contrast on white is at least 4.5:1 for text.

## Colour harmony — the one-accent rule

- One accent colour per site. Everything else is neutral. The accent is
  the brand's own colour when the brand has one; otherwise pick one hue
  and use it sparingly.
- A second accent is allowed only for **data visualisation** (charts,
  maps), where each colour must mean a different data series. Never a
  second accent for decoration, buttons, or highlights.
- Harmony comes from restraint, not from a palette generator: one neutral
  ramp, one accent, and tints of that accent made by mixing it with white
  or black — never a second hue.
- Gradients are not harmony. If two colours sit next to each other, they
  must have a reason (a boundary, a state, a series) — not a blend.
- Dark theme: the same accent, lightened enough to keep 4.5:1 contrast on
  the dark background. Check both themes with `tools/contrast.mjs`.

## Type

- One family for the interface. A second family only for display text, if needed.
- Sizes: 12, 14, 16, 20, 24, 32, 40. Use no more than five in one screen.
- Weights: 400 (body), 500 (labels), 600 (headings). Avoid 700 and above.
- Sentence case for labels and headings.

## Radius and borders

- Outer radius 12px, inner radius 8px. Inner is always smaller than outer.
- Borders: 1px, neutral grey. Prefer a border to a shadow.
