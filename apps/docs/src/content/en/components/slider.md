---
description: "Slider for a value within a range."
astroNote: "`onChange` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Visual.** Track in `bg-quaternary`, fill in `fg-brand-primary`, handle in `slider-handle-bg` with a `slider-handle-border` border and `shadow-md`. The line is 8 px high and responds over 24 px, the same size as the handle.

**Keyboard.** Arrows, Home and End.

**Motion.** With a click on the track or a key, the handle slides to its place in 150 ms. When dragged, it sticks to the pointer. `onChange` gets the value at once, and with reduced motion nothing is animated.

**Range.** With `range` there are two handles and the value is `[minimum, maximum]` (`value`, `defaultValue` and `onChange` all use that form). The fill goes between the two, each handle has its own keyboard control (Tab moves from one to the other) and the minimum never goes past the maximum. Each one has its accessible name, "Minimum" and "Maximum" by default (`labels.min` and `labels.max`). If `range` changes while the slider is on screen, it starts with the values of that mode.

**Showing the value.** `valuePosition="bottom"` writes the value of each handle below it (16px medium) and `valuePosition="top-floating"` puts it in a bubble above (`bg-primary_alt`, `shadow-lg`, 12px semibold); `format` decides how it is written, for example with a percent sign after it. Screen readers say that same text or, if `format` returns a node, the one from `valueText`; with neither, the number. With `valuePosition`, the component reserves the space it takes up.

**In a form.** With `name`, the value is sent; with `range`, two fields with that name, the minimum and the maximum, which you read with `formData.getAll()`. With `disabled` it is dimmed, does not move and is not sent.

**Difference from the preview in the guide.** Like the native `range` in the guide, the control is `inline-block` and sits on the baseline; with the line height of this site it ends up 1px lower.
