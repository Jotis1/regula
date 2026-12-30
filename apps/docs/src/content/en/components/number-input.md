---
description: "Number field with buttons to subtract and add, minimum, maximum and step, in the format of the language."
astroNote: "The buttons and the arrows need JavaScript: use it in an island with `client:load`. `onChange` is a function, so wrap it in a `.tsx`."
---

**When to use it.** Small amounts that are adjusted one by one or by a fixed step: guests, nights, hours. For a continuous range, `Slider`; for amounts of money where the currency has to be chosen, `Input` with its dropdown.

**Moving the focus.** `ref` reaches the text field: use `ref.current.focus()` to go to the first field with an error.

**States.** Those of the `Input` frame: `border-primary` border, 2px `border-brand` focus with no outer ring, error with `border-error_subtle` and the message in `text-error-primary`, disabled at 50%. The buttons change to `bg-primary_hover` on hover and disable themselves at the minimum and the maximum.

**Keyboard.** The up and down arrows add and subtract the step; Home and End go to the minimum and the maximum; Page Up and Page Down, ten steps. The buttons are not in the tab order: with a keyboard, the field is enough.

**Format.** That of the language of `RegulaMessages`, whatever the browser has. By default, `es-ES`: it is written and shown with a decimal comma (`12,5`) and a dot for thousands from five digits up (`10.800`). A dot that cannot be a thousands separator counts as a comma: `12.50` is 12.5. The mouse wheel does not change the value.

**Amounts of money.** With `format={{ style: "currency", currency: "EUR" }}` it is shown in euros, with cents. Leave out `step` for amounts that people type in full: with it, they are adjusted to the step on leaving the field.

**A value between steps.** The field always shows the `value` it receives, even if it does not fall on a step, and the buttons go to the next one. What is typed by hand is adjusted, unless that value does not fall on any step.

**Rules.** The label is always visible. Set `min` and `max` when they really exist: that way the button is disabled at the limit and no error is needed.
