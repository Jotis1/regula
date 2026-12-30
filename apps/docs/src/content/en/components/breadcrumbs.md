---
description: "Navigation path above the page title, with a chevron or slash divider and four types: text, text with line, button and accounts."
---

**Levels.** The first one can be just an icon (`home-line`). The last one is the current page, in `text-brand-secondary`, with no link.

**Divider.** `chevron` (default) or `slash`. The separators stay out of the accessibility tree.

**Types.** Those of the Figma (`Breadcrumbs`, `1122:153`):
- `text`: the usual one.
- `text-line`: the path between two `border-secondary` lines.
- `button`: each item is a button with a background on hover; the current page has `bg-primary_hover`.
- `account`: items in `text-primary`, with an `avatar` before the text (the company logo). To switch account, the item takes in `menu` a `Dropdown` with `variant="account-breadcrumb"`, which is shown instead of the text.

**Phone.** The space between items goes down from 8 to 6 px (from 4 to 2 in `button`); the path does not change. A long name with no spaces is split over several lines.

**Accessibility.** It goes in a `<nav>` called "Breadcrumbs" (change it with `aria-label`), the current page has `aria-current="page"` and the separators stay out of the accessibility tree. If an item is just an icon, its `label` is still there for screen readers.

**No link.** An item without `href` that is not the last one is shown as text: the guide linked it to `#`, which goes nowhere.
