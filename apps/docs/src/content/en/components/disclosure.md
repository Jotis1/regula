---
description: "Collapsible block with a title and free content, which opens and closes without JavaScript."
---

**Disclosure or Accordion.** `Accordion` is a list of questions with text answers. `Disclosure` is a single block with free, dense content: controls, lists, properties. If what you want is a column of frequently asked questions, use `Accordion`.

**When.** To group what does not always need to be in view: a group of properties in a side panel, the advanced settings of a form, the details of a row. `aside` says what is inside without opening it ("3 props", a `Badge`).

**Visual.** The header is 40px high in `sm` and 48px in `md`. It has a 16px chevron in `text-fg-quaternary` that turns on opening, the title in `text-sm` semibold `text-primary`, and `aside` pushed to the right. The content is in `text-sm` `text-tertiary`, lined up with the title. With `divider` (the default) it has a `border-secondary` line at the bottom; remove it with `divider={false}` when several `Disclosure` go one after another inside something that already has borders.

**Accessibility.** It is a `<details>` with its `<summary>`: the browser announces whether it is open or closed, it opens with Enter and Space, and the focus shows with the usual ring. The chevron is decorative. With reduced motion, the chevron turns without a transition.

**Details.** It works without JavaScript and renders on the server. `defaultOpen` leaves it open on load; after that the user is in charge, not the prop.

**Motion.** It unfolds and folds in 260 ms, without JavaScript. A browser that does not support it opens and closes it at once.
