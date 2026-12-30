---
description: "Right side panel to view or edit the detail of an item without losing the list behind it."
astroNote: "`onClose` is a function and opening it needs state: wrap it in a `.tsx` with the button that opens it and use it with `client:load`."
---

**Compositions.** The 23 types of the Figma (`Slide out menu`, `1240:137582`), built with Regula components and with their code, are on its compositions page.

**Visual.** Full-height `bg-primary_alt` panel, `shadow-xl`; header with `spacing-3xl` padding and a close button; footer with a `border-secondary` line. `bg-overlay` backdrop at 70% with blur, the same as the modal.

**Bottom sheet.** With `side="bottom"` it comes up from the bottom, at full width and as tall as its content up to 85% of the screen: designed for the detail on a phone. `radius-2xl` top corners, a decorative 36×4 px handle in `bg-quaternary` at the top, and the body with its own scroll. It enters by fading in and rising from the bottom; with reduced motion, it only fades. The handle cannot be dragged: it closes like the other sides.

**Slideout or Modal.** `Modal` first: to confirm, and also to add or edit something with few fields. The slideout is for long content, or for when people need to look at the page while they use it. Opening a row, a filter or a day is not a reason on its own.

**Accessibility.** The same as `Modal`: the focus does not leave the panel, Escape, the X or a click outside close it, the focus goes back to whatever opened it and the page does not scroll underneath. Without `onClose` there is no X and it cannot be dismissed.

**Details.** The body scrolls if the content does not fit; header and footer stay fixed. If the buttons do not fit in one row, they go one per line, with the last one on top, and `footerStart` below. `contained` renders it inside its container without trapping the focus, as on this page.

**When.** For long content without losing sight of the page ([CMP-009](/standards/components/#cmp-009)).

**Motion.** It enters in 260 ms and leaves in 160 ms. For the exit to be seen, keep it mounted and change `open`: with `{open && <Slideout open />}` it vanishes at once. As soon as it starts to close, the page can be used, the focus goes back to whatever opened it and its last content stays visible. With `contained` it is not animated.
