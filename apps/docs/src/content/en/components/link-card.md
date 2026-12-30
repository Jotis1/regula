---
description: "Card whose link covers its whole surface, with an optional preview that is not interactive."
---

**When.** For lists of destinations that people choose by looking: components, templates, projects. One single action, opening the destination, and a sample that helps to recognise it. If the card has several actions, it is not a `LinkCard`.

**Visual.** A `radius-xl` card with a `border-secondary` border and `overflow-hidden`. The sample goes at the top, at full width. Below it, 16px of padding with the title in `text-md` semibold and the description in `text-sm` `text-tertiary`. On hover, the border changes to `border-primary` with `shadow-sm` and the title is underlined; with keyboard focus, the whole card gets the focus ring.

**Accessibility.** There is only one link, and its name is the title followed by the description. It covers the whole card with its `::after`, so pressing anywhere opens it, even on the sample. The sample sits outside the link, inert and hidden from screen readers: it can have buttons or links drawn in it without them getting focus or clicks.

**Details.** It works without JavaScript. With `as="li"` it is a list item, to go inside a `<ul>`. From Astro, pass the sample and the description as named slots (`slot="preview"` and `slot="description"`).
