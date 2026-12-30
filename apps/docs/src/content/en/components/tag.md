---
description: "Neutral chip for applied filters, editable tags or multiple selections."
astroNote: "With `onRemove` it needs a function: wrap it in a `.tsx` and use it as a `client:load` island."
---

**Visual.** Background `bg-primary`, border `border-primary`, `radius-md`.

**Checkbox.** With `checkable`, the whole tag is the label of a native checkbox: a click on the text or Space checks it, and the text is its accessible name. The checkbox is 14, 16 or 18px depending on `size`, as in the Figma file, and the X is still a separate button. It works without hydration; `onChange` does need an island.

**Removing it.** The X has a touch area of 24px or more. When a tag is removed with the keyboard, the focus moves to the X of the next one or, if it was the last, to that of the previous one. When the only one left is removed, placing the focus is up to you.

**Long texts.** Text that does not fit is cut with an ellipsis, with the counter and the X still in view. Screen readers read it whole.

**Badge or Tag.** Badge reports a status and the system sets it; Tag is added or removed by the user.
