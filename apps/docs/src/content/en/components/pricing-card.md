---
description: "Card of a pricing plan: the plan, the figure, what it includes and the buttons, in ten types."
---

**Types.** Those of the Figma (`_Pricing tier card`, `1346:182709`): with an icon and a grey footer (`icon`), the figure at the top (`call-out`, with its note), the icon over the edge (`icon-offset`), wide with the list in two columns (`dual-check-items`), the plan in a badge and two buttons (`badge`), in a `BadgeGroup` (`badge-group`), aligned to the left with two buttons (`dual-action`), with a band in the brand colour (`banner`) and on a brand background (`primary-simple` and `primary-icon`). Each type has the checks of the Figma (`CheckItem` tinted, outlined or filled, in brand or success).

**Visual.** `bg-primary` with radius 18, `border-secondary_alt` border and `shadow-lg`; the figure in Bricolage `display-lg` (`display-md` when narrow); 32 of padding (24 when narrow). Up to 400 wide (576 in `dual-check-items`); it shrinks with its container. In a grid that stretches the cards, the buttons line up even if the number of benefits is different.

**Use.** Two or three together on the pricing page, all of the same type; highlight one with `banner`, `badge` or a `primary-*` type.

**Accessibility.** An `article` with the plan in an `h3` (change it with `headingLevel`); what it includes is a list, and its checks are decorative. The buttons are rendered as you pass them.
