---
description: "Bar from 0 to 100 without figures, for what the chat makes go up and down, with a full state."
---

**When to use it.** For something that the whole chat pushes together, such as a fear level that rises when they type "AAAH". The bar is 14px high, like that of `StreamGoal`, and follows `value` with a 260 ms transition. It has no figures: what matters is how far it is from full, not the number.

**Full.** With `full`, an indigo ring fades in around the card in 250 ms and leaves the same way. It is the only mark: no pulses or repeats. With `prefers-reduced-motion` it is still a fade, because only the opacity changes.

**Detail.** `value` is clamped between 0 and 100, and `NaN` counts as 0. It has `role="meter"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`, and is named by `label`.

**Avoid.** Using it for a goal with a target: that is `StreamGoal`. Leaving it on screen at 0: remove it when there is nothing to measure.

**Extensions of the guide.** It is a new piece of the family.
