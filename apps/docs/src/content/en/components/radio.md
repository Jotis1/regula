---
description: "Single radio button; you will normally use it inside `RadioGroup`."
astroNote: "Without a directive it works as a native field inside a `<form>`. If you need `onChange`, put it in a `.tsx` island with `client:load`."
---

**When to use it.** When the options are not next to each other, such as a radio in each row of a table. In a list, `RadioGroup`, which already brings the title, the error and the name of the group.

**Inside.** It is a native `<input type="radio">`: the arrows move between the radios with the same `name`.

**How it is read.** Screen readers say the label with its supporting text, but not what is being chosen: wrap single radios in a `FieldGroup` with its title.
