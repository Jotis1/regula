---
description: "Field that turns what you type into tags when you press Enter or comma, with no repeated or empty ones."
astroNote: "Adding and removing tags needs JavaScript: use it in an island with `client:load`. `onChange` is a function, so wrap it in a `.tsx`."
---

**When to use it.** Free lists that the user types: keywords, topics, guests' emails. If the options are fixed and known, `MultiSelect`, which shows them and lets you search.

**Moving the focus.** `ref` reaches the text field: `ref.current.focus()` takes you to the first field with an error.

**Behaviour.** Enter or comma, including the one on a phone keyboard, turn what is typed into a tag; empty and repeated ones are not added. Anything still typed when leaving the field also becomes a tag. A tag longer than the field is cut short. When the form is reset, it goes back to its `defaultValue`. Backspace in an empty field removes the last one. Each tag is a `Tag` of size `md` with its X, which you reach with Tab and which returns the focus to the field when the tag is removed. With `inside`, the field grows taller when the tags do not fit on one line.

**States.** Those of the `Input` frame. Disabled: 50% opacity and no X on the tags.

**Rules.** Label always visible; the hint says how to add one ("Enter or comma to add"). Tags are the user's text: don't use them for statuses or categories of the system, which go in `Badge`.
