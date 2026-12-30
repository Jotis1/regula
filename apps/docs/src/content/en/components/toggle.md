---
description: "Switch for settings that apply at once, with no save button."
astroNote: "`onChange` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Visual.** Track in `bg-tertiary` when off, in `bg-brand-solid` when on; handle in `fg-white` with `shadow-sm`. It uses `role="switch"`.

**Toggle or Checkbox.** If the change has to be confirmed with a button, it is a `Checkbox`.

**Slim.** `variant="slim"` is the slim variant in the Figma file: a track of 32×16 (`sm`) or 40×20 (`md`) with no padding, with a `border-secondary` border while it is off, and the handle at the same height with a `toggle-border` border (when on, `toggle-slim-border_pressed`). Same keyboard, states and `role="switch"` as the normal one; use it where the normal switch is too heavy, such as in table rows or dense lists.

**Standard.** To turn something on or off with immediate effect ([CMP-008](/standards/components/#cmp-008)).
