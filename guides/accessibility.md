# Accessibility

Accessibility is part of the design, not a check at the end. A site that
someone cannot read or use is not a human-quality design.

## Contrast

- Normal text: at least **4.5:1** on its background.
- Large text (18px+ or 14px+ bold): at least **3:1**.
- Check with `node tools/contrast.mjs <foreground> <background>`.
- "Muted" text must still pass 4.5:1. Make it smaller or lighter in
  weight — never a colour too light to read.
- Do not rely on colour alone to mean something. A status needs a label
  or an icon as well as a colour.

## Focus and keyboard

- Every interactive element must be reachable by keyboard, in a sensible order.
- Focus must be visible: a clear `:focus-visible` outline, never `outline: none`
  without a replacement.
- Do not trap focus in a modal. Escape closes it, and focus returns to
  where it was.

## Touch and pointer

- Touch targets at least **44×44px**. Buttons, links, and inputs included.
- Do not put two tappable things so close together that a finger hits both.
- Hover-only information is lost on touch. If it matters, show it always.

## Headings and structure

- One H1 per page. H2, H3 in order, never skipped for looks.
- Landmarks: `header`, `nav`, `main`, `footer`. A screen reader user
  navigates by them.
- Buttons are `<button>`, links are `<a>`. A `<div>` with a click handler
  is neither.

## Images and media

- Every informative image has alt text that says what it shows. Decorative
  images have empty alt (`alt=""`).
- Never put important text inside an image. It cannot be read, searched,
  or translated.
- Video has captions. Audio has a transcript.

## Motion

- Respect `prefers-reduced-motion`: no looping, no parallax, no autoplay
  for people who asked for less motion.
- Motion explains a change (a panel opening, a state changing). It is
  never decoration.

## Bangla

- Bangla text must wrap without breaking juktakkhor apart. Test at 390px.
- Bangla body text 16px minimum on mobile, line height 1.7–1.9.
  See `guides/bangla-typography.md`.
