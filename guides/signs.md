# Signs of template-like UI

Each sign shows what it looks like and what to do. The audit script checks the first group automatically. The rest you judge by eye.

## Checked by the audit script

| Sign | What it looks like | Fix |
|------|--------------------|-----|
| Gradient | `linear-gradient`, `bg-gradient-to-*` | Solid neutral background, or one flat accent |
| Glow | `text-shadow`, `drop-shadow`, coloured `shadow-indigo-500` | Remove. Use a 1px border or a quiet neutral shadow |
| Heavy shadow | Large blur with a coloured rgba | Lower blur, neutral colour, or a border |
| Default AI palette | Indigo, violet, purple, fuchsia | Choose the product's own accent |
| Emoji | Emoji in headings, labels, or buttons | One set of line icons, same size and stroke |
| Exclamation | `Get started now!` | Plain statement, or a plain verb |
| Hype word | Seamless, revolutionary, supercharge | Say what it does, in plain words |
| Bouncing motion | `animate-bounce`, infinite pulse | Remove, or use one short transition |
| Placeholder | `via.placeholder.com`, lorem ipsum, `src="#"` | Real image, real data, or a clear empty state |

## Judged by eye

- **Same-size cards in a perfect row** with the same icon, title, and text. Vary the rhythm and give one card the weight.
- **Too many accents.** More than one colour fights for attention.
- **Empty hero.** A big headline, a button, and nothing that shows the product.
- **Filler stats.** Round numbers such as "10k users" or "300% faster" with no source. Remove them unless the user confirms them.
- **Repeated pills and badges** on every item.
- **Shouting headlines** in all caps or with a greeting such as "Welcome to the future".
- **Uneven spacing.** Gaps that do not come from the same scale.
- **Too many font weights or sizes.** Usually more than four sizes is a sign.
