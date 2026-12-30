---
description: "Progress in a circle or a semicircle, with its value and a label, from 64 to 280px."
---

**When to use it.** For a percentage that deserves the spotlight: quota used, goal reached, storage. For progress inside a list or a row, `ProgressBar`; for the steps of a process, `ProgressSteps`.

**Visual.** Two strokes with rounded ends: the track in `border-secondary` and the arc in `fg-brand-primary`. The stroke is a tenth of the diameter (6px in `xxs`, 16 - 20 - 24 - 28 in the rest). The circle starts at the top and turns clockwise; the semicircle goes from left to right over the top, with the same width and half the height plus half a stroke. In the centre, the label (`text-sm` medium in `text-tertiary`; `text-xs` in `xs` and `sm`; if it is long, it wraps inside the ring) above the value in `font-display` semibold (`display-lg` - `display-md` - `display-sm` - `display-xs`). In `xxs` the value goes inside (`text-sm` semibold) and the label below.

**Accessibility.** It is a `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`; the name comes from `label` (if it is text) or from `aria-label`. The visible text is hidden from screen readers so that it is not read twice.

**Details.** It measures nothing and uses no JavaScript: the arc is an SVG stroke with a `pathLength` of 100, so it renders the same on the server. At 0 the arc is not drawn (the rounded ends would leave a dot).

**Motion.** When `value` changes, the arc and its percentage advance together in 260 ms. With `valueText`, the text changes at once.
