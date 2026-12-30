---
description: "Card with a key figure, its trend and the comparison period."
astroNote: "With `onMenu` it needs a function: wrap it in a `.tsx` and use it as a `client:load` island."
---

**Visual.** Value in Bricolage Grotesque 30/38 semibold; trend in `text-success-primary` / `text-error-primary`, always with an arrow, never colour alone.

**Icon and chart.** The types of the Figma (`Metric item`, `1560:266217`). `iconVariant`: `featured` (coloured circle above), `featured-inline` (circle in the brand colour next to the title), `modern` (square with an edge, above) and `modern-inline` (next to the label and the figure). `chart` is a list of numbers that draws a mini chart without axes in the colour of the trend. It is decorative for screen readers, because the figure and the change already say it. `chartVariant`: `sparkline` (to the right of the figure), `area` (on the right, with the icon in the title), `line` (at full width) and `header` (like `line`, with the title in a grey band). `changeBadge` shows the change as a badge and `footer` adds a footer under a line ("View report", or settings and a button).

**Details.** It works without JavaScript. The trend has its arrow and, for screen readers, "Up", "Down" or "No change" before the figure.

**Without `trend`.** A negative change (`-5%`) shows as down, a change of zero as "No change" and any other as up. With `trend="flat"`, the change is grey and has a dash. In `chart`, a value that is not a number is skipped.

**Extensions of the guide.** In the guide the button with three dots did nothing: here `onMenu` receives the click and `labels.menu` changes its name ("More options"). `menu` also accepts a node, such as a `Dropdown` with its own `trigger`.

**Motion.** To make the figure move when it changes, pass an [`AnimatedNumber`](/components/animated-number/) in `value`.
