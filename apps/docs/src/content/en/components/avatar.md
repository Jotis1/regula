---
description: "Photo or initials of a person in a circle, from 24 to 64px."
---

**Photo that does not load.** It shows the `initials` or, without them, the user icon, with the same accessible name: always pass both. The browser does this, so in Astro it needs an island.

**Initials.** Only the first two letters are shown. A "+3" is written in full.

**Notes.** The background of the initials is `avatar-styles-bg-neutral` with `bg-secondary-solid` text (#52525c, fixed in both themes because the background is too); a 0.5px inner border in 16% black keeps the photo from blending into the background.

**Badges.** They go in the corner, in the place of the status dot (if you pass `status` and `badge`, the badge is shown), and measure from 10 to 20px depending on the size, sticking out by 2px, as in the Figma. `verified` is the `utility-blue-500` seal with a tick; `count` writes the number in white on `fg-error-secondary` (from 100, "99+"; with 0 there is no badge); `company` takes the URL of an image or a node, such as a logo from `@jotis-me/assets/logos`. Each one is announced to screen readers: "Verified", "8 notifications" or whatever `labels.badge` says (without `labels.badge`, the logo is decorative). In `xs` the number of the counter is 6px high: use it from `sm` if it has to be read.
