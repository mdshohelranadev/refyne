# Responsive design

Check four widths: **390** (mobile), **768** (tablet), **1024** (small
laptop), **1440** (desktop). Use `tools/capture.mjs` for screenshots and
`tools/visual-audit.mjs` to catch horizontal overflow.

## Breakpoints

- 390px: one column. Navigation collapses. Type scales down one step.
- 768px: two columns where the content needs it. Navigation may collapse
  or shorten.
- 1024px: the full layout appears, but with tighter spacing than desktop.
- 1440px: the full layout, with a max content width. Content must not
  stretch edge to edge on a wide screen.

## What to check at every width

- **Horizontal overflow:** `document.documentElement.scrollWidth` must
  not exceed `window.innerWidth`. The usual causes are a fixed-width
  element, a long unbroken word or URL, or a negative margin.
- **Navigation:** the menu must open, close, and be reachable by keyboard
  at mobile width. The logo and the close control stay visible.
- **Type scaling:** headings step down as the screen narrows. Body text
  stays 16px. Never shrink body text to fit.
- **Spacing:** section padding shrinks on mobile (for example 48px
  desktop, 32px mobile), but the spacing scale stays the same.
- **Buttons:** at least 44px tall, full width only when there is one
  primary action. Two buttons side by side must both fit.
- **Tables:** scroll horizontally inside their container, or turn into a
  stacked list. Never let a table push the whole page wider.
- **Images:** `max-width: 100%`, always. A fixed-width image is the most
  common cause of mobile overflow.

## Bangla on mobile

- Bangla words are long. Headings that fit in English may overflow in
  Bangla — test with real Bangla text, not a short English placeholder.
- Bangla body text 16px minimum, line height 1.7–1.9.
  See `guides/bangla-typography.md`.

## What not to do

- Do not hide content on mobile to fix a layout problem. Fix the layout.
- Do not design desktop first and then squeeze it. Check mobile first,
  then widen.
- Do not use a separate mobile site. One site, one content, four widths.
