# Signs of AI design slop

## The Context rule — read this first

**A popular trend alone is never slop.** A gradient, a rounded card, or a
badge is only slop when it is used without a reason, repeated without
variation, or copied from the same template everyone else uses. Before
flagging anything, ask: what is this product, who uses it, and what is this
element for? If the brand's own identity uses a gradient, keep the gradient
and fix the layout instead. If a badge carries real information (a plan, a
status), keep it and remove the decorative ones. Context, brand, and purpose
decide — never a checklist alone.

The audit script checks the first group automatically. The rest you judge by
eye, with screenshots (see `tools/visual-audit.mjs` and `tools/capture.mjs`).

## Checked by the audit script

| # | Sign | What it looks like | Fix | When it is OK |
|---|------|--------------------|-----|----------------|
| 1 | Gradient | `linear-gradient`, `bg-gradient-to-*` | Solid neutral background, or one flat accent | The brand's own gradient, used once, on purpose |
| 2 | Gradient text | `bg-clip-text` rainbow headline | One solid heading colour | Never for body text; rarely for a single display word |
| 3 | Glassmorphism | Blurred translucent panel over a busy background | Solid surface with a 1px border | A real overlay (a menu over a photo) where the content behind is meant to show through |
| 4 | Glow | `text-shadow`, coloured `shadow-indigo-500` | Remove. Use a 1px border or a quiet neutral shadow | A single intentional glow on one focal element |
| 5 | Heavy shadow | Large blur with a coloured rgba | Lower blur, neutral colour, or a border | A floating panel (modal, dropdown) that must lift off the page |
| 6 | Default AI palette | Indigo, violet, purple, fuchsia | Choose the product's own accent | The brand colour genuinely is purple |
| 7 | Emoji | Emoji in headings, labels, or buttons | One set of line icons, same size and stroke | Emoji the user typed as content (a chat message, a review) |
| 8 | Exclamation | `Get started now!` | Plain statement, or a plain verb | A real quote from a person |
| 9 | Hype word | Seamless, revolutionary, supercharge | Say what it does, in plain words | A real, verifiable claim with evidence next to it |
| 10 | Bangla hype | বিপ্লবী, যুগান্তকারী, অসাধারণ | Say what it does, in plain Bangla | A real quote, or a verified award |
| 11 | Generic hero | "Welcome to the future", "Unlock the power", "All-in-one" + big centred headline + two buttons | A headline that says what the product does, with the product visible | Never — write the real thing |
| 12 | Generic CTA | "Get started now", "Try it free today" | A verb that names the action: "Create an invoice", "See pricing" | Never — name the action |
| 13 | Decorative blob | Blurred colour circles floating behind everything | Remove, or replace with one real visual | Never as decoration |
| 14 | AI illustration | undraw-style or "AI-generated" placeholder art | A real product view, a real photo, or nothing | Never as a stand-in for the product |
| 15 | Bouncing motion | `animate-bounce`, infinite pulse | Remove, or use one short transition | A loading state that must show activity |
| 16 | Placeholder | `via.placeholder.com`, lorem ipsum, `src="#"` | Real image, real data, or a clear empty state | Never in a finished screen |
| 17 | Rounded excess | 3+ very round elements (`rounded-3xl`, `rounded-full`, 24px+) in one file | One radius scale: outer 12px, inner 8px | A product whose brand is genuinely soft and round — then use it consistently, not randomly |
| 18 | Badge / pill excess | 4+ badges or pills in one file | Keep the one that carries information; delete the rest | A list where each item genuinely has a status |

## Judged by eye

| # | Sign | What it looks like | Fix | When it is OK |
|---|------|--------------------|-----|----------------|
| 19 | Same-size cards in a perfect row | Identical icon, title, text, repeated 3–6 times | Vary the rhythm: give one card the weight, group the rest, or use a list | A pricing table, where comparison needs identical cards |
| 20 | Too many accents | More than one bright colour fighting for attention | One accent; the rest neutral | Data visualisation, where each colour means a different series |
| 21 | Empty hero | Big headline, a button, nothing that shows the product | Show the product: a screenshot, a real example, a real number | A brand page whose only job is a feeling — and then the feeling must be specific |
| 22 | Filler stats | "10k users", "300% faster" with no source | Remove unless the user confirms them | Real numbers with a source and a date |
| 23 | Repetitive icon pattern | The same outline icon style on every feature, saying nothing | One real visual per idea, or no icon at all | A settings list, where icons are navigation, not decoration |
| 24 | Shouting headlines | All caps, or a greeting ("Welcome to...") | Sentence case, say what it is | A real brand wordmark in caps |
| 25 | Uneven spacing | Gaps that do not come from one scale | Use the spacing scale in `guides/spacing-and-colour.md` | Never — spacing always comes from the scale |
| 26 | Too many font sizes | More than five sizes on one screen | A small type scale; see `guides/english-typography.md` and `guides/bangla-typography.md` | A long editorial page with a deliberate display scale |
| 27 | Predictable section order | Hero → features → testimonials → pricing → FAQ, every time | Reorder by what the reader needs first; cut a section that earns nothing | A page where the reader genuinely needs that order |
| 28 | Poor hierarchy | Everything the same size, so nothing is first | One clear first thing per screen; the rest quieter | Never — every screen has a first thing |
| 29 | Unnecessary animation | Scroll reveals, parallax, floating elements on every section | Remove; keep motion only where it explains a change | One transition that explains a state change |
| 30 | Artificial illustration | Generic 3D shapes, floating blobs, stock "team" photos | A real photo of the real product, team, or place | A real photo the user supplies |
