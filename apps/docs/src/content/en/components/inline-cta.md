---
description: "Invitation card inside a page to encourage a secondary action (connect something, upgrade something)."
astroNote: "Dismissing it with `onClick` needs a function: wrap it in a `.tsx` and use it as a `client:load` island. So does the `email` type: it keeps what was typed and calls `onSubmit`."
---

**Visual.** A `radius-xl` card with a border and `shadow-xs`.

**Types.** The seven in the Figma (`Inline CTA`, `1255:131915`), templates over the same props. Without `type`, `image` if you pass an image and, if not, `actions`.
- `image` and `actions`: title, text and buttons, with the image on the left or without it.
- `email`: the email field with its label and the "Subscribe" button; the button or Enter call `onSubmit(email)`.
- `change-plan`: an inner card with the icon, the name, the price and the description of the plan, and the buttons inside.
- `upgrade-plan`: a list of what it includes, each item with its green check.
- `payment-method`: the card with the logo (from `@jotis-me/assets/payments`), "Visa ending in 1234", the expiry date, the email and the edit button.
- `receipt`: the file with its icon (`FileIcon` from `@untitledui/file-icons`), name and size, and the buttons.

**When narrow.** The card adapts to its own width (container queries): under 448 px the image goes at the top and, with `type`, the buttons take the full width, with the main action first, like the Figma on mobile.

**Rules.** One per screen at most, and it can always be dismissed ("Not now"). If it blocks the work, it is not a CTA: it is an `Alert`.

**Details.** It works without JavaScript. The title is an `<h3>` (in the guide it was a block with no heading level); `headingLevel` sets another level without changing how it looks. The image goes on the left at 240px wide; without `imageAlt` it is treated as decorative.
