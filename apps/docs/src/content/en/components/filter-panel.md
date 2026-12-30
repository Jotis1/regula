---
description: "The content of the filters panel for a Slideout: rows of filters, add, clear and apply."
astroNote: "`onApply` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**The filters.** `fields`, `value` and `onChange` work as in `FilterMenu`.

**Visual.** The one in the Figma (`Filters slideout menu`, `12232:375462`): inside a `Slideout` with the title "Filters" and its description, each filter takes two lines (field and operator; below, the value and the X), with "Add filter" at the end and, fixed to the bottom, "Clear all" and "Apply filters". Without filters, "No filters" and "Add filter".

**Use.** When the filters do not fit in a menu: many filters, long values or narrow screens. You provide the `Slideout`, with its title and its `onClose`; close it on applying if you want.

**Accessibility.** The `Slideout` is the named dialog; inside, each control has its own name and the footer stays in view on scrolling. "Clear all" empties the rows and applies with no filters.
