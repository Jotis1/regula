---
description: "Picker of several options with a search box and checkboxes; the field sums up what is chosen."
astroNote: "Opening the list, searching and choosing need JavaScript: use it in an island with `client:load`. `onChange` and `summary` are functions, so wrap it in a `.tsx`."
---

**When to use it.** To choose several options from a known list, above all a long one: teams, categories, accounts. For a single option from a short list, `Select`; for free text from the user, `TagInput`.

**Moving the focus.** `ref` reaches the button of the field: use `ref.current.focus()` to go to the first field with an error.

**Behaviour.** The field is a button with the frame of `Input`: with nothing chosen it shows the placeholder and, with something chosen, the summary in `text-primary` and its supporting text in `text-tertiary`. Opening it shows the list under the field, with the search box at the top (it ignores accents: "mar" finds "Márketing"), the options with their checkbox and supporting text, and a footer with "Reset" (clears everything) and "Select all". Choosing does not close the list or empty the search; when it is opened again, the search box is empty. When the form is reset, it goes back to its `defaultValue`. When nothing matches, it shows "No results", "Try another word." and a "Clear search" button.

**Keyboard.** Enter, Space or the down arrow open the list with the focus in the search box; the arrows move through the options and Enter checks or unchecks them; Tab reaches the footer; Escape closes without touching the selection and returns the focus to the field.

**States.** Those of the `Input` frame; when open, the border changes to 2px `border-brand`. The option under the mouse or the keyboard is in `bg-primary_hover`; a checked checkbox is in `bg-brand-solid`.

**Rules.** The label is always visible. If a number is not enough to know what is chosen, give the names in `summary` (for example, the first two and "and 3 more").
