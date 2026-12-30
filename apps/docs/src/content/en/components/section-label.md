---
description: "Title of a settings section with its supporting text, required mark, help and actions."
astroNote: "Without `help` it is rendered on the server, with no island. With `help`, the tooltip needs JavaScript: use it in an island with `client:load`."
---

**When to use it.** On settings pages and long forms, in the left column, next to the fields of each section: it says what is set there. For the header of a content section with actions on the right, `SectionHeader`.

**Visual.** Semibold title in `text-secondary`; asterisk in `text-brand-tertiary`; 16px help icon in `fg-quaternary`; supporting text in `text-tertiary`; actions 12px below, 8px apart.

**Accessibility.** The title is a heading (`h3` by default: choose the right level for the page). The asterisk is hidden from screen readers, which say "required" instead. The help icon is a button, named "Help: " and the title, that opens its text in a tooltip.
