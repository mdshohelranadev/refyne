# Right-to-left layouts

Read this when the content is in an RTL language: **Arabic, Hebrew, Urdu,
or Persian**. Those are the languages that mirror.

## Bangla is NOT RTL

Bangla is a left-to-right (LTR) language. Do **not** mirror Bangla layouts,
do not put `dir="rtl"` on Bangla content, and do not apply any rule in this
file to Bangla. Bangla typography has its own rules — see
`guides/bangla-typography.md` (fonts, line height 1.7–1.9, juktakkhor,
mixed Bangla + English, mobile wrapping).

## Set the direction (RTL languages only)

- Put `dir="rtl"` on `<html>` (or the container) and `lang` with the real language code, such as `lang="ar"`.
- Do not hard-code `left` and `right`. Use logical properties: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `border-inline-end`.
- In Tailwind, use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*` instead of `ml-*`, `mr-*`, and so on.

## What mirrors and what does not

- **Mirror:** arrows, back and forward buttons, progress direction, list alignment, the order of steps.
- **Do not mirror:** logos, photos, clocks, play icons, numbers in a phone number, and charts that read left to right by convention.

## Numbers and dates

- Keep numerals consistent. Decide between Western and native digits per product, and use the same one everywhere on the screen.
- Keep phone numbers, codes, and URLs in LTR inside an RTL line, with `dir="ltr"` on that span.

## Type and line height

- Use a font with full script coverage. Example: Noto Sans Arabic for Arabic.
- Arabic needs more line height than Latin, usually 1.6 to 1.8 for body text. Check that vowel marks are not clipped.
- Do not use italic for emphasis. Most of these scripts have no true italic.

## Check

- Read the screen in the target language, not in English with a flipped layout.
- Test at mobile width. Long words in these scripts often break badly.
