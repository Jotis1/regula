---
description: "320px panel for the Twitch channel page, with title, text, rows of data and an optional action."
astroNote: "With `action.onClick` it needs a function: wrap it in a `.tsx` and use it as a `client:load` island. With `action.href`, it does not."
---

**When to use it.** In "About the channel", schedule, rules and links. Twitch asks for a width of 320px: export each panel as a PNG image 640px wide (2x) so that it looks sharp on dense screens. The title is in Bricolage Grotesque semibold (24/32); the rest, in Geist. The action is a full-width secondary `Button`.

**Avoid.** More than one action per panel. Paragraphs of more than four lines: nobody reads a long panel, even less with the stream on in the background.

**Extensions of the guide.** `action.onClick`, for an action without `href` (in the guide that button did nothing).

**Accessibility.** It is a section with a name (the title, in an `<h3>`); the rows are a definition list (`<dl>`) with the tabular figure on the right.
