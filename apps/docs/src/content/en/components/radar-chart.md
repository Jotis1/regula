---
description: "Radar chart: one series per polygon over axes that come out of the centre. You move through it axis by axis."
---

**Use.** To compare a few series on several axes with the same scale: activity by day, scores by area. With many axes or exact values, a `Table` or a `BarChart`.

**Interaction.** Moving close to an axis shows a bubble that compares all the series on it. The names in the legend show and hide their series, and the scale adjusts to what is left.

**Visual.** The shape is the one in the Figma (`Radar chart`, `1084:7362`): a grid of polygons and spokes in `border-secondary`, and each series with a 2 px border and a very soft fill. The scale goes on top of the polygons, so that it can always be read.

**Missing data.** Pass `null` where there is no value: it leaves a gap and reads "No data". A zero is a zero. With no data at all it reads "No data", or whatever you pass in `empty`.

**Long names.** They go on several lines, and the drawing shrinks just enough for them to be read in full.

**Format.** `format` accepts the options of `Intl.NumberFormat` (`{ style: "currency", currency: "EUR" }`) or a function. From a Next.js server page or in an Astro island, use the object: a function does not reach the browser. Without `format`, numbers use the separators of the catalogue's language.

**Only the drawing.** `interactive={false}` removes exploring, selecting and the focus: for mockups, paper or a thumbnail.

**Accessibility.** Tab enters it and the arrows move through it. The values of each axis are announced, and all of them are in a table only for screen readers: one axis per row and one series per column. Without JavaScript the full drawing is shown, without buttons that would do nothing. The chart reserves its height: the page does not jump when it becomes active.
