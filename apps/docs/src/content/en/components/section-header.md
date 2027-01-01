---
description: "Header of a section inside a page: title, description, actions and line."
---

**Tabs, search and buttons.** The types of the Figma (`Section header`, `1214:38`), as slots for components of the package: `tabs` (some `button-border` `Tabs` under the title), `search` (an `Input` with the magnifying glass, on the right), `actions` (buttons or a `ButtonGroup`, on the right) and `menu` (the three dots, last). When narrow, the menu moves up next to the title, and the search and the buttons go below, at full width. Title `text-lg-semibold` (`text-md` in `sm`), description `text-sm` in `text-tertiary`.

**Use.** Settings pages and long forms: one header per group of fields.

**On a home page.** With `size="lg"`, the title is in Bricolage, in `display-sm` (`display-xs` in a narrow place), and the description in `text-lg`. Set `divider={false}`: between the sections of a home page, space already separates.

**Narrow spaces.** If the title and the actions do not fit in one row, the actions move down to their own.

**Details.** It works without JavaScript. The title is an `<h2>`, below the `<h1>` of `PageHeader`. In a section inside another one, `headingLevel={3}` changes the tag without changing the look.
