---
description: "Card with more information about a link or a button, on hover or on reaching it with the keyboard."
astroNote: "The link and the card go together in a `.tsx`, with `client:load`."
---

**When.** To preview what is behind a link: a person's profile, the summary of an expense. A sentence that explains a control goes in `Tooltip`, and anything that opens on press, in `Popover`.

**Don't.** Don't put anything that is only there: on a phone, a tap follows the link and the card does not appear (it opens on a long press).

**Behaviour.** It opens after 300 ms of hovering, so passing the mouse across does not open it. It stays open while the mouse is on the link, on the card or on its way between them, and closes 200 ms after leaving. If it is taller than the space it has, it scrolls inside.

**Accessibility.** It also opens on reaching it with the keyboard; Tab goes into it and Escape closes it. The card describes the link (`aria-describedby`).

**Motion.** It comes out of the link and goes back towards it in 160 ms.
