---
description: "Text field that suggests while you type and takes any value."
astroNote: "Use it in a `.tsx` with `client:load`: without JavaScript there are no suggestions."
---

**When.** When there are likely answers but not all of them are known: a city, a shop, an email address. If only the ones in the list are valid, `Select` with `searchable`; to choose several, `MultiSelect`.

**Moving the focus.** `ref` reaches the text field: use `ref.current.focus()` to go to the first field with an error.

**Email.** With `type="email"` it completes the domain after the at sign: "arthur@gm" offers "arthur@gmail.com". On leaving the field, if the domain looks very much like a known one, it asks below: "Did you mean arthur@gmail.com?". `domains` changes the ones it suggests, for example to put your company's first: `domains={["jotis.me", "gmail.com"]}`.

**It never changes what is written.** The question is not an error: it is not in red and does not stop the form from being sent, because that domain may really be somebody's ([CMP-016](/standards/components/#cmp-016)). It does not check that the address exists either.

**Errors.** With `error` it shows the alert icon at the end, like `Input`. While it loads, you see the loading one.

**With a server.** Change `options` in `onChange`, set `loading` while they arrive and `filter={false}` to show everything the server returns. The field does not request anything on its own.

**Keyboard.** The arrows move through the suggestions, Enter chooses and Escape closes the list. The search ignores case and accents.
