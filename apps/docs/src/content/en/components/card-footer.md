---
description: "Footer of a card: a link or a text on the left and the actions on the right."
---

**Use.** It goes inside [`Card`](/components/card/), last. The main action goes at the end of `actions`. For the footer of a section or a form without a card, [`SectionFooter`](/components/section-footer/).

**In a row.** With cards of different texts, all the footers stay at the same height if the cards take the height of the row, which is what a grid does by default.

**Details.** It works without JavaScript. If they do not fit, the actions go down to another row. `divider={false}` removes the line above.
