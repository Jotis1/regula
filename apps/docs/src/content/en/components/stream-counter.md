---
description: "One or two stream counters in a row, such as the deaths and scares of a game."
---

**When to use it.** In a corner of the game overlay, always in view. The text is in `text-tertiary` and the figure in `text-display-xs`, tabular and in Spanish format (`1.284`). With two, a `border-secondary` line separates them.

**Motion.** When a figure changes, only that figure runs to the new one in 260 ms. When it goes up by one it changes at once, because there is nothing in between. With `prefers-reduced-motion` it always jumps.

**Avoid.** More than two counters: from the third on, they are not painted. Counters that nobody looks at: if it does not change in the whole game, you don't need it.

**Detail.** A value that is not a whole number of 0 or more is painted as 0. Each counter is a `<dt>`/`<dd>` pair inside a `<dl>`, and it is not a live region: a screen reader does not read every change.

**Extensions of the guide.** It is a new piece of the family.
