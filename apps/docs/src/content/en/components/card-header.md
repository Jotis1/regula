---
description: "Header of a card: title with an optional badge, description, actions and menu, with a line below."
astroNote: "With `onMenu` it needs a function: wrap it in a `.tsx` and use it as a `client:load` island."
---

**Visual.** Title in `text-lg-semibold`; padding 20/24; `border-secondary` separator.

**Use.** It heads tables and panels inside a card: pass it in the `header` of [`Card`](/components/card/). It has no background of its own: the card provides it (`bg-primary`), so it does not cover the card's border or radius, and `overflow-hidden` is not needed. For the title of the whole page, `PageHeader`; for a block without a card, `SectionHeader`.

**Little width.** If the title and the actions do not fit in one row, the actions move down to their own and the menu stays next to the title.

**Details.** It works without JavaScript. The title is an `<h3>` (in the guide it was a block with no heading level), and `headingLevel` sets the right one for your page without changing how it looks; the badge is `brand` unless you give another colour.

**Extensions of the guide.** As in `MetricCard`: `labels.menu` changes the name of the three-dot button ("More options") and `menu` also takes a node, such as a `Dropdown` with its own `trigger`.
