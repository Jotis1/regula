---
description: "Bar chart, stacked by default, to compare amounts by period or category. It can be explored and selected."
---

**Use.** Spending by category and month. To compare categories, above all with long names, `orientation="horizontal"`: each name has its own line and the bar is easy to tap. For months or days, vertical. Five series at most: group the rest under "Other". Same series colours as `LineChart`.

**Interaction.** When you hover over a column, a bubble shows every series and the total. When you press one or more, the sum, the average and the difference from the previous one appear below. Grouped (`stacked={false}`), each series is counted separately, because adding up income and expenses means nothing. `onSelect` receives the selected positions, so you can filter another part of the page with them: see the composition below. The names in the legend show and hide their series, and the scale adjusts to what is left.

**Missing data.** Pass `null` where there is no data: it leaves a gap and reads "No data". A zero is a zero. With no data at all it reads "No data", or whatever you pass in `empty`.

**Long names.** Vertically they take up two lines and are cut off if they do not fit. Horizontally they take up to 40% of the width. You can read them in full when you hover over the bar and when you select it. Horizontally, the height comes from the number of bars (44 px each), unless you pass `height`.

**Format.** `format` takes the `Intl.NumberFormat` options (`{ style: "currency", currency: "EUR" }`) or a function. From a Next.js server page or in an Astro island, use the object: a function does not reach the browser. Without `format`, numbers use the separators of the catalogue's language.

**Marker.** `marker` {`index`, `variant`?, `value`?, `label`?} pins a `ChartMarker` over a bar: the line from the top of the stack and the bubble with the total. While the chart is being explored, you see the bubble of what is being looked at.

**Drawing only.** `interactive={false}` removes the exploring, the selection and the focus: for mockups, paper or a thumbnail.

**Accessibility.** Tab takes you in and the arrows move through it (up and down too when horizontal), as do Home and End; Enter or Space select and Escape clears the selection. Each value is announced, and all of them are also in a table just for screen readers. Say in `aria-label` what the chart shows; by default it says "Gráfica de barras" ("Bar chart").

**Details.** A legend on the right moves below if the drawing is left with less than 320 px. The scale includes zero and goes below it if there are negative values. Without JavaScript you see the whole drawing, with no buttons that would do nothing. The chart reserves its height, so the page does not jump when it becomes active. Changes in the data and in the selection are animated in 260 ms, or are immediate with reduced motion.
