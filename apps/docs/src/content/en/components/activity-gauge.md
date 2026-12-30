---
description: "Activity rings: up to three concentric progress rings with a figure in the centre. Hover over a ring to look at it and press it to pin it."
---

**Use.** For two or three progress values compared at a glance (usage by device, goals). For how a total is split, `PieChart`; for a single value, `ProgressCircle`.

**Interaction.** When you hover over a ring or its row, the others fade and the centre shows its name and progress. Pressing it pins it, and `onSelect` receives its position, or `null` when it is released.

**Visual.** The shape comes from the Figma (`Activity gauge`, `1078:155`): rings of 8, 12, 16 or 18 px depending on the size, with the progress starting at the top and round ends. The track has the colour of its ring, very soft, and the colours are the same as in the other charts.

**Size.** In a narrower space it shrinks, and the figure in the centre gets smaller until it fits.

**Format.** By default, "72%". `format` takes `Intl.NumberFormat` options, which apply to the value, or a function `(value, max)`. From a Next.js server page or in an Astro island, use the object: a function does not reach the browser.

**Drawing only.** `interactive={false}` removes the exploring, the selection and the focus: for mockups, paper or a thumbnail.

**Accessibility.** With a legend, each row is a button. Without one, the drawing takes the focus and the arrows move through it; Enter pins and Escape releases. The values are also in a table just for screen readers: "Mobile, 72%". Without JavaScript you see the whole drawing, with no buttons that would do nothing. The chart reserves its height, so the page does not jump when it becomes active.
