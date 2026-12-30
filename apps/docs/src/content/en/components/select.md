---
description: "Dropdown with the look of `Input` and a list under the field, with supporting text, icon, avatar or dot for each option, to choose one from a short list."
astroNote: "Opening the list and choosing need JavaScript: use it in an island with `client:load`. `onChange` is a function, so wrap it in a `.tsx`."
---

**When to use it.** To choose one option from a short, known list (up to ~12): category, owner, status. For several options or with search, `MultiSelect`.

**Avatar with initials.** Screen readers read the initials before the name of the option: a photo is better.

**Moving the focus.** `ref` reaches the button of the field or, with `searchable`, the text box: use `ref.current.focus()` to go to the first field with an error.

**`onChange` changes.** It used to receive the event of the native `<select>`; now it receives the chosen value (`onChange={(value) => …}`). Code that read `event.target.value` must now read the argument.

**Behaviour.** The field is a button with the frame of `Input`: it shows the chosen option with its icon, avatar or dot and its supporting text in `text-tertiary`, and a chevron on the right. Without `placeholder` it starts with the first option chosen. Opening it shows the list under the field, as wide as the field, with `radius-xl`, `shadow-lg` and a `border-secondary_alt` edge; the option under the mouse or the keyboard is in `bg-primary_hover`, the chosen one has a 20px check in `fg-brand-primary`, and if there are more options than fit, the list scrolls. It is no longer the native menu of the system: you lose the phone's own picker and gain the same menu in every browser. The value is sent with the form using `name` (React Aria renders a hidden `<select>`).

**Keyboard.** Enter, Space or the down arrow open the list; the arrows move through the options, typing a letter jumps to the option that starts with it, Enter chooses and closes, returning the focus to the field, and Escape closes without changing anything.

**States.** Those of the `Input` frame; open or focused, a 2px `border-brand` border (`border-error` with an error), with no outer ring. Disabled at 50%. A `disabled` option is shown at 50% and cannot be chosen.

**With search.** With `searchable` the field is a text box (a React Aria combobox) with the magnifying glass at the start, "Search" as the default `placeholder` and the chevron at the end: as you type, the list only shows the options whose text contains what is written, ignoring capitals and accents, and the first one is highlighted, so Enter chooses it. The arrows move through the ones that are left, Escape closes the list and, on leaving the field, the text of the chosen option comes back. When nothing matches, it shows `labels.noResults` ("No results"). The text of the field is that of the option (`textValue`, or its label if it is text): the icon, the avatar or the dot only appear in the list. It does not support `defaultOpen`.

**Several at once.** That is [`MultiSelect`](/components/multi-select/): with `variant="tags"` it shows each chosen option as a tag inside the field.

**Inside `Input`.** `leadingSelect` and `trailingSelect` use this same list, without a frame of their own.
