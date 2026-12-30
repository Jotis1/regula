---
description: "Frequently asked questions that open and close: icon on the left or right, with a divider, and one open at a time."
---

**Visual.** It follows the Figma (`_FAQ item`, `1358:191490`): the question in `text-lg` semibold, the plus and minus icon in a circle of 24 in `fg-quaternary`, and the answer in `text-md` `text-tertiary`, aligned with the text. Without a divider, 32 between questions; with it, a `border-secondary` line and 24 above and below.

**Use.** The frequently asked questions of a pricing or help page. Keep the answers short; if more is needed, link to the help.

**Accessibility.** Each question is a heading with an `aria-expanded` button that controls its answer, a region named after the question. Enter and Space open and close; the up and down arrows, Home and End move the focus between questions. Without JavaScript, the ones that start open are visible.

**Motion.** The answer unfolds and folds in 260 ms, and the icon goes from plus to minus. While closed, it does not take the focus and is not read out.
