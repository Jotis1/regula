---
description: "A colour token with its light value and its dark value at once, and its utility ready to copy."
---

**When.** To document colour tokens: it shows both themes at once, whatever the theme of the page. `row` goes in a `Table` cell; `card` stacks name, swatches, utility and use in a card.

**Avoid.** Passing it anything other than a six-digit hexadecimal, or a token that is not a colour (shadows, radii, spacing). The values come from `@jotis-me/tokens`: don't copy them by hand.

**Visual.** Two 20px swatches (24px in `card`) with `radius-md`, each with its hexadecimal in Geist Mono 12px `text-tertiary`. The colour of each swatch is inline, and its 1px edge is the `border-primary` of its own theme (`#d4d4d8` in the light one, `#3f3f46` in the dark one), not that of the page: that way it stands out from its own colour and from the page background in any theme. The utility is a button with a `bg-secondary` background in Geist Mono.

**Accessibility.** The swatches are decorative: the value is given as text, preceded for screen readers by "Light theme" or "Dark theme". `border-primary` falls below 3:1 against the background, but the information is in the hexadecimal, not in the edge. The utility is a normal button.

**Details.** Pressing the utility copies it and says so with `CopyTooltip` (mount it once on the page); if the clipboard fails, the tooltip says so as on the rest of the site, and `onCopy` gets the utility and whether it worked. Without `utility` there is no button.
