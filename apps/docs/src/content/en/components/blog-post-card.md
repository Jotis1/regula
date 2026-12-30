---
description: "Card for a blog post: cover, category, title, summary and author, loose or in a card, with four kinds of header."
---

**Types.** Those of the Figma (`Blog post card`, `1390:58`). `simple`: the cover, with a radius of 18, sits directly on the background; `card`: everything in a `bg-primary` card with a border, the cover edge to edge and the text with a margin of 24. `meta` chooses what goes with the title: `category` puts the category in `text-brand-secondary` and the author at the bottom; `read-time`, a `BadgeGroup` with the category and the reading time; `tags`, author and date at the top and coloured tags at the bottom; `overlay`, the author and the category over the cover, with a backdrop and blur, and "Read post"; without a cover, they go with the text. The title is in `text-lg` semibold with the `arrow-up-right` arrow, and the summary in `text-md` `text-tertiary` on three lines (two when horizontal).

**Use.** On the home page of the blog and in "Related posts". Horizontal for featured posts; in a container narrower than 576 px it goes back to vertical, like the Figma on a phone.

**Accessibility.** An `article` with the title in an `h3` (change it with `headingLevel`); the title is the link and its area covers the whole card, so there is only one link per post. The arrow and "Read post" are decorative.
