---
description: "Legend of series with a coloured dot and the name, which can also show and hide them."
---

**In the charts.** Charts include it on their own when there is more than one series.

**When to use it on its own.** When one legend serves several charts or goes somewhere else on the card. Pass the series in the same order as the chart so that the colours match.

**With buttons.** With `onToggle`, each name is a button that shows or hides its series: you store the hidden ones and pass them in `hidden`. `onHighlight` tells you when a name is hovered or focused, and is called with `null` on leaving. A function cannot cross over from the server: use it inside a client component.

**Details.** Without `onToggle` it works without JavaScript. It is a list: screen readers say how many series there are. The dots are decorative; a hidden series is shown with a hollow dot and its name crossed out, and is announced as a button that is not pressed.
