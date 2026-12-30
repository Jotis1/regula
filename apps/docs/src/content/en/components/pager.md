---
description: "Previous and next at the end of a page: one card per direction, with the name of the page it leads to."
---

**Pagination or Pager.** `Pager` moves through named pages that form a sequence (guides, areas of standards, the components of a group) and goes at the end of the page. `Pagination` moves through the numbers of a long list.

**Visual.** A `radius-xl` card with 16px of padding and a 1px `border-secondary` edge, which changes to `bg-primary_hover` on hover. At the top, the direction in `text-xs` `text-tertiary` with its 16px arrow, on the left in "Previous" and on the right in "Next", which is also aligned to the right. Below it, the name of the page in `text-md` semibold. On a computer the two cards share the width; on a phone they stack. A long name without spaces breaks into several lines.

**Accessibility.** It is a named navigation with normal links, with `rel="prev"` and `rel="next"`. The focus uses the ring of the system, with the keyboard. The arrows are decorative.

**Details.** Without `previous` or `next` it renders nothing. It works without JavaScript. It has no margin of its own: separate it from the content with `className` (`mt-14` on this website).
