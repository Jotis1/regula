---
description: "Multi-line text field with the same label, hint and states as `Input`."
astroNote: "Without a directive it works as a native field inside a `<form>`. If you need `onChange`, put it in a `.tsx` island with `client:load`."
---

**When to use it.** Free text of more than one line: notes, descriptions, messages. For a short piece of data, `Input`; for formatted text, `TextEditor`.

**Visual.** Minimum height 104px (86 in `sm`), can be resized vertically.

**Keyboard.** Enter starts a new line and Tab leaves the field.

**How it is read.** Screen readers say the label and, after it, the hint or the error that replaces it.

**Tags.** For a tag field with several lines, use [`TagInput`](/components/tag-input/) with `multiline`.
