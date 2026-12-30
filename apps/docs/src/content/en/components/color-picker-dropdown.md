---
description: "Colour picker in a dropdown: six triggers that open the ColorPicker in a popover."
astroNote: "`onChange` is a function and cannot cross from Astro into an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Visual.** It follows the Figma (`Color picker dropdown`, `12424:15898`): swatches of 20 and 28, the secondary button with swatch, text and chevron, the link version with no border, the field with the swatch, the hex and the opacity apart, and the field with a label. The panel is the `solid` `ColorPicker` with its tabs (solid, gradient, image) and its X, 8 px from the trigger and aligned to the right. The `select` field is 320px wide, or the width of its column if that is smaller, and the panel fits on a screen of 320.

**Use.** Where colour is just one more setting in a form or a toolbar and does not deserve to take up space open. If colour is chosen often, the `ColorPicker` in full view.

**In a form.** With `name` it sends the six-digit hex (`#7f56d9`), like `<input type="color">`; with opacity below 1, the eight-digit one (`#7f56d980`). Resetting the form goes back to the initial colour and calls `onChange`. With `disabled` it does not open and is not sent.

**Accessibility.** The trigger is a button with a name and a value ("Colour: #7F56D9"; in `select`, the label and the value). The panel is a dialog with the same name in a React Aria popover: Escape or the X close it and the focus goes back to the trigger. It needs JavaScript to open.
