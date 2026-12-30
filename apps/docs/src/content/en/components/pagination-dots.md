---
description: "Dots or lines that say which page or slide you are on, with or without a frame, and that lead to another one if given onChange."
astroNote: "Without `onChange` it is only an indicator and works without JavaScript. With `onChange` (a function), wrap it in a `.tsx` with `client:load`."
---

**When to use it.** To say which slide or step of a short series you are on: a carousel, a welcome tour, a gallery. To move through the pages of a table or a list, `Pagination`.

**Visual.** Each mark is in `bg-quaternary` and the current one in `bg-brand-solid`. In `dot`, the dot is 8px (`md`, 12px from the next one, or 16px with `onChange`) or 10px (`lg`, 16px apart); in `line`, the line is 44px long and 8 or 10 high. With `framed` they go on a `bg-primary` pill with 8px (`md`) or 12px (`lg`) of padding, to place them over an image.

**Behaviour.** Without `onChange` it is an indicator: it cannot be pressed. With `onChange`, each mark is a button that leads to its page, with a press area of at least 24 by 24px, a colour one step darker on hover and the focus ring with the keyboard.

**Motion.** When the page changes, the mark travels to the current one in 200 ms, wherever it is. With reduced motion it changes instantly.

**Advancing on its own.** With `variant="line"`, `onChange` and `fillMs`, the current line fills up in that time and the previous ones stay full. When you jump to another one, the ones on the way fill up one after another, or empty when going back, always in 260 ms. `onFilled` tells you when it is complete: that is where you move to the next one or stop at the last. `paused` leaves it where it is. Always add a button to stop it, and if the viewer has asked for reduced motion, start with `paused`.

**Accessibility.** The indicator says "2 of 5" only for screen readers and its marks are decorative. With `onChange` it is a group of buttons named "Go to page n of N", with `aria-current` on the current one.
