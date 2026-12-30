---
description: "Decorative background behind headers, empty states or welcome cards: grids or concentric shapes that fade out."
---

**Visual.** 1px `border-secondary` lines; `utility-neutral-300` dots every 32 px; `bg-secondary` squares. It fills its whole container (`position: absolute; inset: 0`), so the parent needs `position: relative` and the content needs its own `position: relative` to stay on top.

**Size.** The grids and the dots fill their container, whatever its size. With `width` and `height` they are drawn at that size, in the centre. `circles` and `squares` have their own size, set by `size`.

**Rules.** Decoration, not information: it has `aria-hidden`. One per view, and never behind tables or long text.

**Details.** It works without JavaScript. The same `seed` always gives the same squares, on the server and in the browser too. `tech-grid` repeats a piece of 24 by 24 dots, so that the page stays light.

**Difference from the preview in the guide.** Here the name of the pattern under each sample is in Geist Mono, the code font of the guide; in the preview it was in the browser's monospace. It is only the caption of the example, not the component.
