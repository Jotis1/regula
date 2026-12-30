---
description: "Expandable tree of folders and files, with level guides."
astroNote: "`onSelect` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Advanced.** The type in the Figma file (`Tree view`, `12451:566966`): each row has a checkbox, an icon (folder, file or the node in `icon`, such as an `Avatar` `xs`) and connectors between levels. Checking a folder checks everything inside; with only some of it checked, its checkbox is left half checked. The arrow opens and closes without checking; the row (or Space) checks and unchecks. `onCheckedChange` gets the checked leaves. `size="md"` makes the rows taller and the text larger.

**Open folders.** With `open`, the app is in charge: `onOpenChange` gets the new list, and the folder changes when you change `open`. It is useful for "Open all" or to open the way to a search result. Without `open`, the tree keeps track by itself.

**Moving.** With `onMove`, each row has a handle to move it before, after or inside another, with the mouse, by touch or with the keyboard (Enter on the handle, arrows to choose the place, Enter to drop and Escape to cancel). The tree tells you the item, the destination and `position` (`before` - `after` - `inside`), and you change `items`. You can only drop inside an item with `children`, even if it is empty, and never inside itself. Without `onMove` there is no handle and its code is not loaded.

**File types.** Put a `<FileIcon type="pdf" size={24} />` from `@untitledui/file-icons` in `icon`: at 16px you cannot tell them apart.

**Visual.** Rows of 32px, `text-sm-semibold` in `text-tertiary`, 16px icons; selected, `bg-secondary_hover`. Each level is indented 24px, with a `border-secondary` line.

**Width.** It takes that of its box. Limit it with `className` if you need to.

**Use.** Browsing documents (Ornatus) or hierarchies of categories. More than four levels is a bad sign.

**Motion.** When a folder opens, its rows unfold in 260 ms and the arrow turns. When it closes, the reverse. The keyboard and screen readers do not wait: the tree changes at once and only the drawing moves. With reduced motion it is not animated.

**Keyboard.** When you come in with Tab, the focus goes to the chosen row. The ↑ ↓ arrows move the focus without choosing, → opens and ← closes (or goes up to the parent). Click, Enter or Space choose the row and open or close the folder, even if it was already chosen. The arrow of a folder is a button that opens and closes it without choosing it.

**Details.** Without `icon`, anything with `children` gets `folder` and files get `file-04`. `textValue` on an item gives the text for the keyboard search when `label` is not text.
