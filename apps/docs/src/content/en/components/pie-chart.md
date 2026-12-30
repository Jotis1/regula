---
description: "Pie or donut chart for the split of a total. Each slice is looked at on hover and pinned on press."
---

**Rules.** It shows six slices at most, each with its own colour. With more, the five largest stay and the rest go together on their own in "Other", in grey. If all the extra ones have their own `color`, nothing is grouped. The list on the right has the name, the value and the percentage of each one: colour alone is not enough. Remove it (`legend={false}`) only if those figures are right beside the chart.

**Other.** Pressing "Other" opens it: its slices fill the ring and the list, with their percentage of the total. "Back" or Escape returns. Opening it does not call `onSelect`. Pinning a slice inside gives its position in `data`, and if `selected` points to one inside, the chart starts already open. With `legend={false}`, press the centre or outside to go back.

**Interaction.** Moving over a slice or its row dims the others and shows its value in the centre. Pressing pins it, and `onSelect` receives its position, or `null` when it is released. With a small hole (`hole` below 0.5) the value shows in a bubble.

**Format.** `format` accepts the options of `Intl.NumberFormat` (`{ style: "currency", currency: "EUR" }`) or a function. From a Next.js server page or in an Astro island, use the object: a function does not reach the browser. Without `format`, numbers use the separators of the catalogue's language.

**Only the drawing.** `interactive={false}` removes exploring, selecting and the focus: for mockups, paper or a thumbnail.

**Accessibility.** Each row of the list is a button. Without the list, the drawing takes the focus and the arrows move through it; Enter pins and Escape releases. The values are also in a table only for screen readers. Use `aria-label` to say what is being split ("October spending by category"); by default it says "Pie chart".

**Details.** In a space narrower than `size` it shrinks, and the text in the centre gets smaller until it fits. Without data, or with everything at zero, it shows a grey ring with "No data", or whatever you pass in `empty`. With `hole={0}` it is a pie; with a single value, a whole ring. Without JavaScript the full drawing is shown, without buttons that would do nothing. The chart reserves its height: the page does not jump when it becomes active. Changes in the data and in the selection are animated in 260 ms, or are immediate with reduced motion.
