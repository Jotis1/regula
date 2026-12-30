---
description: "Link to skip the header and go to the content with the keyboard. It is only visible when it gets the focus."
---

**When.** On every page with a header or a menu, as [`ACC-003`](/standards/accessibility/#acc-003) asks. It goes first inside `<body>`, before the header.

**The destination.** The content has the `id` it points to: `<main id="contenido">`.

**Behaviour.** It is off the screen until it gets the focus with Tab. Then it appears at the top left, above everything. Pressing Enter takes the page to the content, and the next Tab carries on from there. It does not need JavaScript.

**Seeing it still.** The examples on this page have `className="static"`, so that it can be seen without focus. Leave it out in an app.
