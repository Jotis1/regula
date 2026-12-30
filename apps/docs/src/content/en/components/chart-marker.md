---
description: "Chart marker: a vertical line with its dot and the bubble with the value."
---

**In LineChart and BarChart.** With the `marker` prop {`index`, `series`?, `variant`?, `value`?, `label`?}: the line goes down from the dot (or from the top of the stacked bar) to the axis, and the bubble shows its value with `format` and the label of the axis, or whatever you pass. While the chart is being explored, its bubble makes way for that of what is being looked at.

**Visual.** It follows the Figma (`Chart marker`, `8100:193259`): the bubble is the one from `Tooltip` (`bg-primary-solid`, value in semibold and the second line in `tooltip-supporting-text`), 14 px above the dot.

**Accessibility.** The line and the dot are decorative; the bubble is text and is read out. The marker is fixed: for the value under the pointer, charts already show their own.
