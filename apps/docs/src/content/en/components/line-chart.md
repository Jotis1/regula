---
description: "Line chart for how one or more series change over time. You can move along it, measure a stretch and zoom in."
---

**Use.** Four series at most: with more, the lines cover each other. If exact values have to be compared, a `Table`.

**Interaction.** On hover, a guide line and a bubble show the value of every series at that point. Dragging measures a stretch: below, you see how much each series changes, and you can zoom in for a closer look. `onSelect` receives the start and the end of the stretch, or `null`. The names in the legend show and hide their series, and the scale adjusts to what is left.

**Legend and titles.** The legend goes above (by default with two or more series) or on the right, in a column; there, it moves below if the drawing is left with less than 320 px. `axisLabels` renders the title of the vertical axis rotated on the left and that of the horizontal one below the labels.

**Missing data.** Pass `null` where there is no data: it leaves a gap and reads "No data". A zero is a zero. With no data at all it reads "No data", or whatever you pass in `empty`.

**Colours.** In order: `utility-brand-600`, `utility-pink-500`, `utility-sky-500`, `utility-orange-500` and `utility-purple-400`. Neighbours can be told apart in light, in dark and with the most common forms of colour blindness.

**Format.** `format` takes the options of `Intl.NumberFormat` (`{ style: "currency", currency: "EUR" }`) or a function. From a Next.js server page or in an Astro island, use the object: a function does not reach the browser. Without `format`, numbers use the separators of the catalogue's language.

**Marker.** `marker` {`index`, `series`?, `variant`?, `value`?, `label`?} keeps a `ChartMarker` fixed over a point. While someone moves along the chart, the bubble of the point they are looking at is shown.

**Just the drawing.** `interactive={false}` removes moving along it, selection and focus: for mockups, paper or a thumbnail.

**Accessibility.** You enter with Tab and move along it with the arrows, Home and End; with Shift you measure a stretch and Escape removes it. Each value is announced, and they are all also in a table just for screen readers. Say in `aria-label` what the chart is about ("Expenses from November to October"); by default it says "Line chart".

**Details.** The scale includes zero and goes below it if there are negative values. Without JavaScript you see the whole drawing, without buttons that would do nothing. The chart reserves its height: the page does not jump when it becomes active. Changes in the data and in the selection animate in 260 ms, or are immediate with reduced motion.
