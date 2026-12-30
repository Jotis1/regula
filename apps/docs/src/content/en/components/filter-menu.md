---
description: '"Filters" button with the number of active filters, which opens a menu to add, remove and apply them.'
astroNote: "`onApply` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Visual.** The one in the Figma (`Filters dropdown menu`, `12232:366410`): the secondary button with `filter-lines`, "Filters", the number in a pill and the chevron, with a `bg-secondary` background if there are filters. The menu, 624 px wide (or the width of the screen minus 32), has one row per filter (field and operator of 160 px, the value and the X) and, at the bottom, "Add filter", "Clear all" and "Apply filters". On a phone, the value of each filter goes on its own line. Without filters, "No filters" with its explanation and "Add filter". If a field has `options`, its value is chosen in a `MultiSelect` with search, "Reset" and "Select all", which sums it up as "2 selected - 16 users".

**Use.** It is the first option for filtering. It goes above a table or a list, next to the search: in `FilterBar`, inside `extra`. With many filters or long values, `FilterPanel` in a `Slideout`.

**Accessibility.** The button says how many filters are active ("Filters, 3 active filters"). The menu is a dialog in a React Aria popover: Escape closes it without applying and the focus returns to the button. Each control in each row has its own name ("Field of filter 2", "Remove filter 2"). Only rows with a field and a value are applied.
