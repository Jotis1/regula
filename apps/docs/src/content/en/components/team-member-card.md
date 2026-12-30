---
description: "Person of the team: avatar or photo, name, job title, biography and social links, in seven types."
---

**Visual.** The one in the Figma file (`_Team member`, `1458:240598`): an avatar of 56 with the name beside it, below it or centred; a square photo above or on the left (from 512 px of container; below that, above, as in the Figma file on a phone); or a 3:4 photo with the text in a glass panel, floating or at full width; if the text does not fit, the card grows. Name in semibold `text-md`, job title in `text-brand-secondary`, biography in `text-tertiary`, social links in `fg-quaternary`. The glass is `bg-overlay/60` with blur (darker than in the Figma file, so that the white text can be read over any photo).

**Use.** The team or "About us" page, in a grid, all of the same type.

**Accessibility.** An `article` with the name in an `h3` (change it with `headingLevel`), which is a link when there is an `href`. The photo needs its `alt`; the social icons, their name ("Arthur Dent on X").
