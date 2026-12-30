---
description: "Segmented group of joined secondary buttons, to choose one option out of a few (periods, views) or to mark several."
---

**Visual.** The chosen one has `aria-pressed` and the `bg-secondary_hover` background.

**When.** From 2 to 5 short options that change what is shown on the same screen. To move between sections, use `Tabs`.

**If it does not fit.** The group keeps to the width of its box and the options scroll inside it. With the keyboard, the focused one is brought into view.

**Several.** With `selection="multiple"` each option is turned on and off on its own, like bold and italic. `value`, `defaultValue` and `onChange` are then a list, in the order of `items`. For a single button that stays pressed, `ToggleButton`.

**Motion.** The background of the chosen option slides from the previous one in 200 ms. With several, each background fades in.
