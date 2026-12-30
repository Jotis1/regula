---
description: "Pagination for a page or a card with the ten types of the Figma: text, buttons, minimal, advanced and button group, with square or circular numbers."
astroNote: "`onChange` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Visual.** Separated from the table by a `border-secondary` line.

**Types.** The ten of the Figma (`Pagination`, `1115:68622`) are six values of `variant` plus the alignment:
- `page-minimal` (the default, the usual one): Previous and Next as buttons, numbers in the middle.
- `page-default`: Previous and Next as text.
- `card-default`: like `page-minimal`, with the padding of a card.
- `card-minimal`: "Page N of T" and the buttons; `align` `left`, `center` or `right` (the default). With `pageSizes` it adds the "10 per page" list.
- `card-advanced`: page box, rows per page (10, 25, 50 and 100 if you do not pass `pageSizes`), first and last; `align` `left` or `center`.
- `card-button-group`: everything in one bar with a border; `align` `left` or `right`.

**Shape and narrow spaces.** `shape="circle"` makes the numbers round. If its container is narrower than 576 px, the buttons show only the icon (their name is still there for screen readers) and the numbers are replaced by "Page N of T".

**Accessibility.** It goes in a `<nav>` named "Pagination"; the current page has `aria-current="page"` and each number is announced as "Page N". Previous is disabled on the first page and Next on the last one: they do nothing, but they keep the focus, so that keyboard users do not lose their place. Pressing the current page does not call anything.

**Shortening.** Up to 7 pages, all of them are shown. With more, near the ends it shows `1 2 3 … 8 9 10`, and in the middle `1 … 4 5 6 … 10`.

**Texts.** `labels` changes "Previous", "Next", the name of the navigation, the name of each number, "Page N of T", "N per page", "Rows per page", "Showing page", "Go to page", "First page" and "Last page".

**Page box.** In `card-advanced`, pressing Enter or leaving the box goes to the page typed in; a number out of range goes back to the current one.
