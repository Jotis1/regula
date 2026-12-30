---
description: 'A "Copied" bubble next to the pressed button, to say that something has been copied to the clipboard.'
astroNote: "The bubble needs JavaScript: mount it once with `client:idle`. With `copyAttribute` it works on static HTML that has that attribute; with `useCopy`, the button has to be in an interactive component."
---

**The hook.** `useCopy()` returns `copy(text, element)`, which copies the text and shows the bubble next to that element.

**When.** When copying a value that the user does not see change: a utility, a variable, the name of an icon. The bubble sits right by the pressed button, which is where the user is looking. For notices about the state of the app, `Notification`.

**How to use it.** Mount a single `CopyTooltip` per page. From React, `const copy = useCopy()` and `onClick={(e) => copy("bg-brand-solid", e.currentTarget)}`. In static HTML, `<CopyTooltip copyAttribute="data-copy" />` and `data-copy="value"` on each button: no other JavaScript, as in the token tables of this website.

**Visual.** The bubble of `Tooltip`: `bg-primary-solid` background, white 12px semibold text and `shadow-lg`. It appears centred over the element, 10px away and with its arrow; below if it does not fit above, and never past the sides of the window. It only says "Copied", without repeating what was copied, which could be long. If the clipboard fails, "Couldn't copy: select it by hand". It goes away on its own after 1.5 s or when the page scrolls.

**Accessibility.** It is a `role="status"` that is always on the page and only changes its text, which is what screen readers announce, without moving the focus. It takes neither clicks nor focus.

**Details.** If several are mounted, only the first one responds. `CodeSnippet` does not use it: it keeps its own ✓ and its own "Copied".
