---
description: "Checkbox to turn on independent options, with a label and supporting text."
astroNote: "Without a directive it is a native checkbox that is sent with the form. `indeterminate` and `onChange` need a `.tsx` island with `client:load`."
---

**When to use it.** To choose several independent options, or to accept something that is saved when the form is sent. If it applies straight away, `Toggle`; if only one can be chosen, `RadioGroup`.

**Visual.** Ticked: `bg-brand-solid` with a white check of 1.67px. Not ticked: `border-primary` border. Label in `text-secondary` medium; supporting text in `text-tertiary`. The box sits 2px lower to line up with the first line.

**Inside.** It is a native `<input type="checkbox">`: Space to tick it, sent with forms, and `required`. `indeterminate` sets the DOM property and `aria-checked="mixed"`.

**Keyboard.** Tab reaches each checkbox and Space ticks or unticks it.

**How it is read out.** The name of the checkbox is its label with the supporting text. Halfway (`indeterminate`), it is announced as partially checked.

**Standard.** To choose several, or to turn on something that is saved later ([CMP-008](/standards/components/#cmp-008)).
