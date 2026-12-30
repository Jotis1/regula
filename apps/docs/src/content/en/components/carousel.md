---
description: "Changes slides with arrows, dots, the keyboard and by swiping, or shows them in a strip that scrolls."
astroNote: "Changing slides needs JavaScript: use it in an island with `client:load`. With `variant=\"strip\"` the row scrolls without it: the island (`client:visible`) only moves the dots. The slides are React nodes, so it goes in a `.tsx`."
---

**When to use it.** A short series of content of the same kind that is seen one at a time: news, photos of a product, steps of a presentation. If the content is essential, don't hide it behind a carousel: put it in a list.

**Visual.** A full-width box with `radius-xl` that clips the slides. On top, a round `bg-primary` arrow on each side, 16px from the edge and centred vertically (36px in `md`, 44 in `lg`), and at the bottom, centred and at 16px, the `PaginationDots` dots on their pill (`md` or `lg`). Each slide fills the box; its height comes from its content.

**Behaviour.** The arrows and the dots change slides; at each end the arrow fades and does nothing (it does not loop). With the focus inside, ← and → work too. You can drag with a finger or the mouse, and the slide follows: on release, 48px or more to one side moves to the next or the previous one, and with less it goes back to its place. Dragging over a link does not open it. With a single slide there are no arrows or dots. It does not advance on its own. The track moves with a 300 ms transition, which `prefers-reduced-motion` removes.

**Variants.** `slides` (the usual one) shows one at a time. `strip` is a strip: the slides go in a row, each `slideWidth` px wide with 12px between them, which scrolls sideways with a finger or the wheel (`overflow-x: auto`, `scroll-snap-type: x mandatory`) and stops at each one. It lets you see part of the next one: each slide is at most the width of the container minus 48px. It has no arrows and does not use JavaScript to scroll; below, the `PaginationDots` dots without `onChange` only show which one is in view. Without hydration they mark the first one; with `client:visible` they follow the row, and at the end they mark the last one. If all the slides fit, the dots are not shown. In `strip`, `index`, `defaultIndex`, `onChange`, `arrowVariant` and `labels` do not count, except `slideOf`, which gives the "1 of 6" text of the dots for screen readers.

**Accessibility.** It is a region with a name and the role "carousel"; each slide is a group, "n of N". The ones out of view have `inert` and `aria-hidden`, so their content does not take the focus and is not read out. Moving from one to another announces "2 of 5". The arrows keep the focus when they reach an end (they use `aria-disabled`). `strip` is a list with a name (`aria-label`) and an item per slide; all of them stay in the accessibility tree and you can move along the row with the keyboard, with no arrows of its own.

**Details.** The slides in the example are made with components: the carousel does not come with images.
