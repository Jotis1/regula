---
description: "Several fields or checkboxes under one title, with the hint and the error of the group."
astroNote: "With native fields inside (`Input`, `Checkbox`) it works without a directive in a `<form>`."
---

**When.** When several fields answer a single question: the days you open, the notifications you want, an address. To give a title to part of the page, use `SectionHeader`.

**Hint.** It goes between the title and the fields: it is read before filling them in.

**Errors.** The error belongs to the whole group ("Choose at least one"). It appears under the fields and does not remove the hint. An error in a single field goes in that field. The component does not validate: you give it the error.

**Disabled.** `disabled` turns off all the native fields inside: they cannot be used and are not sent.

**Accessibility.** It is a `<fieldset>` with its `<legend>`: a screen reader says the title on entering the group, along with the hint and the error.
