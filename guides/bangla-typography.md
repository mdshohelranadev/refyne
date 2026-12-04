# Bangla typography

Bangla is a left-to-right (LTR) language. Never apply RTL layout, mirroring,
or `dir="rtl"` to Bangla content. See `guides/mirrored-layouts.md` for the
languages that are actually RTL (Arabic, Hebrew, Urdu, Persian).

Do not apply English typography rules blindly to Bangla. Bangla glyphs are
taller, juktakkhor (conjuncts) are wider, and vowel signs (kar, phala) sit
above and below the base letter. Everything below follows from that.

## Fonts

- **Hind Siliguri** — first choice for UI and body text. Clean, readable,
  good on mobile.
- **Noto Sans Bengali** — safe fallback, wide coverage, good for long text.
- **Noto Serif Bengali** — for editorial headings and long-form reading.
- Load the font with a proper fallback stack, for example:
  `font-family: "Hind Siliguri", "Noto Sans Bengali", sans-serif;`
- Never use a font without Bengali coverage for Bangla text. If the font
  falls back to a system font mid-word, juktakkhor break.
- Do not use italic for Bangla. Bengali script has no true italic; a
  slanted fake looks broken. Use weight or colour for emphasis.

## Line height and spacing

- Body line height: **1.7–1.9** (English needs only 1.5–1.6). Kar and phala
  need the extra room or they clip.
- Heading line height: 1.3–1.5 for Bangla headings.
- Paragraph spacing: about 1em between paragraphs. Bangla paragraphs
  look crowded faster than English ones, so do not tighten them.
- Check at mobile width: long Bangla words must wrap without breaking
  juktakkhor apart.

## Juktakkhor, kar, and phala

- Test with real words that contain conjuncts (ক্ষ, জ্ঞ, স্ত, ত্র, ন্ত) and
  vowel signs (া, ি, ী, ু, ূ, ৃ, ে, ৈ, ো, ৌ, ্).
- If a conjunct renders as two separate letters, the font is wrong.
- If kar/phala overlap the line above or below, the line height is too small.
- Never letter-space Bangla text. Letter spacing breaks the connection
  between a base letter and its kar/phala.

## Mixed Bangla + English

- English words inside Bangla text keep their Latin font. Never force a
  Bangla font onto Latin letters, and never force a Latin font onto Bangla.
- Use a font stack where the Latin font and the Bangla font sit well
  together at the same size. Latin text usually needs to be about 1–2px
  smaller than the surrounding Bangla to look the same height.
- Numbers, codes, URLs, and phone numbers stay in Western digits and LTR,
  inside a `dir="ltr"` span when they sit in a Bangla sentence.

## Numerals and punctuation

- Decide once per product: Bengali numerals (০১২৩) or Western numerals
  (0123). Use the same one everywhere on a screen.
- Bangla punctuation: use । (dari) to end sentences, not a Latin full stop.
- Do not put a space before । or , — the same as English punctuation rules.

## Headings and hierarchy

- Bangla headings are usually one or two sizes smaller than the English
  equivalent at the same visual weight, because the glyphs are taller.
- Sentence case does not apply to Bangla. Keep headings short and plain.
- One H1 per page, in order, as in English.

## Mobile

- Body text 16px minimum on mobile. Bangla at 14px is hard to read.
- Buttons and touch targets at least 44px tall.
- Test wrapping on a real 390px screen. Bangla words are long; a heading
  that fits in English may overflow in Bangla.

## Before publishing

- Bangla copy must be checked by a native speaker. A machine translation
  or a wrong conjunct is visible to every Bangla reader at once.
