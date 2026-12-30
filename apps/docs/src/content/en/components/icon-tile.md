---
description: "Tile with an icon and its name, to choose it from a grid of icons."
---

**When.** In a grid of icons where you choose one (an icon picker, the catalogue of the website). With `onSelect` it is a button; with `href`, a link to the page of the icon.

**Avoid.** Multiple selection: a tile only marks itself, and whoever uses it decides how many are chosen. Nor is it a button with an icon and text for a toolbar: that is what `Button` is for.

**Visual.** It is at least 84px high, with `radius-lg`, the icon at the top and the name below in `text-xs` medium. It has a 1px `border-secondary` border and, on hover, `bg-primary_hover`. When chosen, the border becomes 2px `border-brand` and the background `bg-brand-primary_alt`: you can tell by the thickness, not only by the colour. The name is cut off with an ellipsis if it does not fit.

**Accessibility.** The button announces whether it is chosen with `aria-pressed`; the chosen link, with `aria-current`. The full name is the accessible name and is also in `title`, even if it looks cut off. The icon is decorative.

**Details.** Without `href` or `onSelect` it is a button that does nothing: pass one of the two. `size` only changes the size of the icon, not that of the tile.
