---
description: "Two stacked layers and a line that divides them: before and after, light and dark, two versions of a screen."
astroNote: "Moving the line needs JavaScript: use it in an island with `client:load`. Without it, the line stays at `defaultValue` and does not move. The layers are React nodes, so it goes in a `.tsx`."
---

**When.** To show the effect of a change with both versions in view: a screen in light and dark, a design before and after a redesign, a retouched photo. The two layers have to be the same thing seen in two ways, at the same size.

**Avoid.** Two different pieces of content that cannot be compared by eye, and layers with controls that the user has to press: the slider covers the whole box and takes the clicks. For a single image with a caption, use an image.

**Visual.** A `radius-xl` box with both layers at full width. The top one (`after`) is clipped with `clip-path: inset(0 0 0 <value>%)` and shows the one below up to the line. The line is 2px wide in `fg-brand-primary` and has a 36px handle in `bg-brand-solid` with two white chevrons. The labels go in the bottom corners, in a `modern` `Badge`.

**Keyboard.** Tab reaches the control. ← and ↓ move the line 1 to the left, → and ↑ move it 1 to the right, Page Up adds 10 and Page Down takes away 10, Home takes it to 0 and End to 100. The focus ring appears on the handle. With the mouse or a finger, you can drag from any point of the box; vertical scrolling of the page still works on touch screens.

**Accessibility.** The control is a slider named after `label` that announces its value as "55% After". The bottom layer has `aria-hidden` and `inert`: it is not read and does not get the focus, and the one that counts for screen readers is the top one. Both labels are text, not just a position.

**Details.** It renders on the server with the line at `defaultValue` and a layer on each side. Without JavaScript it does not move: the control stays disabled until the client hydrates it, so that there is never a control that does nothing. To show the same screen in light and dark, use `light-mode` and `dark-mode` from `@jotis-me/tokens` on each layer; a `dark-mode` inside a `light-mode` is not supported, so put the light one inside a dark container or make the two layers siblings, never the other way round. With `value`, the parent is in charge.
