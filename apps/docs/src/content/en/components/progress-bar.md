---
description: "8px progress bar with the percentage on the right or below."
---

**Visual.** Track `bg-quaternary`, fill `fg-brand-primary`.

**Colour.** `color` changes the fill to `success`, `warning` or `error`: a budget that is close to its limit or has gone over it. Say what is happening in text too, because not everyone can see colour alone.

**Near zero.** At 0 nothing is drawn. Above 0 at least 3% of the bar is always shown, so that people can see it has started.

**Floating label.** `top-floating` and `bottom-floating` put the percentage in a bubble (`bg-primary_alt`, `shadow-lg`, 12px semibold) centred on the end of the bar, above or below, without going past the sides. The bar does not cut off the bubble and reserves the space it takes up. The bubble is decorative: `aria-valuenow` announces the value.

**Standard.** For a long load that can be measured ([CMP-006](/standards/components/#cmp-006)).

**Motion.** When `value` changes, the bar and its number advance together in 260 ms; `aria-valuenow` has the new value from the start. In Astro, it has to be in an island to advance.
