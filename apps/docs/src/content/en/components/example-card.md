---
description: "Card that shows a good or a bad use: the specimen over the checkerboard, and a verdict with its text."
---

**When.** To document a rule with an example in view: "Do" and "Don't" as a pair, or "Instead of" and "Better" to suggest a change. The `caption` text gives the reason in one sentence.

**Avoid.** Several specimens in the same card: each one shows a single thing. And don't leave the verdict without text: the word says what it is, the text says why.

**Visual.** A `radius-xl` card with a `border-secondary` border. At the top, the `TransparencyGrid` checkerboard with the specimen centred and 24px of padding; with `grid={false}` the background is plain. At the bottom, set apart by a line, a `Badge`: `success` with a check in `do` and `better`, `error` with an X in `dont` and `instead`, and the text in `text-sm` `text-tertiary`.

**Accessibility.** It is a `<figure>` with its `<figcaption>`. The verdict is a word with its icon, never just the colour. The specimen is interactive: if it is only for show, give it `inert` (and `aria-hidden`) to keep it out of the tab order.

**Details.** It renders on the server, without JavaScript. The texts of the verdicts are those of `es`. `labels` changes them, for a guide in another language.
