---
description: "A figure that runs through the values in between when it changes, instead of being replaced all at once."
astroNote: "Pass `format` as an object and add `client:load` or `client:visible`: without a directive you see the figure, but it does not move when it changes."
---

**When.** For a figure that changes in front of the user: when choosing another period, when filtering or when new data arrives. It goes in the `value` of `MetricCard` or inside any text, and takes its size and colour.

**Avoid.** Animating a figure that changes several times a second, or counting up from zero on load to attract attention: motion responds to a change ([STA-003](/standards/states/#sta-003)).

**Motion.** 260 ms, slowing down at the end. A new value halfway through starts from the one on screen. It does not move on load or with `prefers-reduced-motion`.

**Server page.** A function cannot travel to the browser: from a Next.js server page or in an Astro island, `format` has to be an object. A function also receives the values in between, with all their decimals, so round inside it.

**Accessibility.** While it moves, a screen reader only finds the final value. It does not announce it on its own: if the change needs to be announced, put it in a `role="status"` region.
