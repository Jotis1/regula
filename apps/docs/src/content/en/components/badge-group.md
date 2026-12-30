---
description: "A badge inside another with a message, to tell people about something new or a status and take them to see it."
---

**When to use it.** Above a title or in the header of a section, to announce something new ("New - We have published the empty states") or a status that needs attention, with a link to see it. For a label on its own, `Badge`; for a notice that interrupts, `Alert` or `Banner`.

**Visual.** `pill`: round container with a `utility-*-50` background, `utility-*-200` border and `utility-*-700` text, and the badge inside on `bg-primary`. `modern`: `bg-primary` container with `radius-lg`, `border-primary` border and `shadow-xs`, `text-secondary` text and a `utility-*-500` dot. With an action, there is an arrow at the end (after the message if the badge goes first, inside the badge if it goes last) and, on hover, the background goes one step up (`utility-*-100`, or `bg-secondary` in `modern`).

**Accessibility.** With `href` it is a link and with `onClick` a button, named after the badge and the message ("New We have published the empty states"); the arrow and the dot are decorative. Without an action it is text, with no role. Colour is never the only thing that informs: the badge says it in words.
