---
description: "Star rating, with partial fill in steps of 10% and its value for screen readers."
---

**The text.** The package also exports `ratingLabel(value, max)`, which gives "4,5 de 5", Spanish for four and a half out of five.

**Visual.** The star of the Figma (`Star icon`, `1232:9`): a `bg-tertiary` background and, on top, the same star cut with `clip-path` to the fill, in `fg-warning-secondary` (yellow) or `fg-primary` (grey). In white, to go over a photo, the empty ones are translucent white. The fill goes in steps of 10%, like the eleven variants of the Figma: 4.5 is four full stars and one half full.

**Use.** To show a score (reviews, average rating). It is not a control: to ask for a rating, use a `RadioGroup`. In a table, the `rating` cell of `Table`.

**Accessibility.** It is an image with a name: screen readers announce "4,5 de 5" (with the Spanish decimal comma), and the stars are decorative. `label` changes it. It works without JavaScript.
