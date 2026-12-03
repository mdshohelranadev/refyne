# Refyne

Refyne is a UI polish skill by **Md Shohel Rana**.

It turns AI-looking, template-like UI into a professional, human-made design — without changing features, section order, or real information.

Use it when a site looks vibecoded or generic, and you want it to look like a real product built by a human team.

## What it fixes

- Spacing on a 4px grid, equal things at equal sizes
- Colour: one neutral ramp, three text roles, one accent used sparingly
- No gradients, no glow, no coloured shadows, no colour blobs
- No emoji in the UI — one set of simple line icons
- Plain, honest copy — no hype words, no exclamation marks, no greeting headlines
- Type: one interface font, weights 400–600 only, sentence case
- Layout: first screen as a whole, one primary action
- Real photos and real data only — no invented data, no labelled placeholders
- Quiet motion only — nothing looping or bouncy

## House rules baked in

- Light theme only, white / very light grey backgrounds
- Mobile-responsive first, desktop also responsive
- **Gigsterra:** bright blue `#0865FE`, black `#1F1F1F`
- **Ekota Youth Forum Bangladesh:** green `#009944` / red `#E61C24`

Fork it and change the palettes in `SKILL.md` to your own brand — the process stays the same.

## How to use in Muse

1. Clone this repo:
   ```bash
   git clone https://github.com/mdshohelranadev/refyne.git
   ```
2. Copy the folder into your Muse custom skills:
   ```bash
   cp -r refyne ~/workspace/custom-skills/refyne
   ```
3. In Muse, ask:
   > Polish this screen with Refyne

Muse will look at the screen first, decide its character, pick one rich moment, then fix spacing, colour, words, type, layout, images, and motion — in that order.

## How to use in other agents

Copy `SKILL.md` into your agent's skills folder and ask it to follow it. The file is plain Markdown and does not depend on any tool.

## License

MIT — see [LICENSE](LICENSE). Free to use, fork, and adapt. Credit is appreciated but not required.
