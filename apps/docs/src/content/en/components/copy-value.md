---
description: "A value with its copy button next to it: an IBAN, a payment reference, a key."
astroNote: 'The button needs JavaScript: use it in an island with `client:visible`. For the "Copied" bubble, also mount a `CopyTooltip` on the page.'
---

**When.** For something the user is going to paste somewhere else: the IBAN and reference of a bank transfer, an API key, an invitation code. To copy a block of code, `CodeSnippet`.

**How to use it.** `<CopyValue value="ES91 2100 0418 4502 0005 1332" />`. If what you see is not what gets copied, pass it as a child: `<CopyValue value="ES9121000418450200051332">ES91 2100 0418 4502 0005 1332</CopyValue>`. With a `CopyTooltip` mounted on the page, its "Copied" bubble also appears, or its message if the browser does not allow copying.

**Visual.** The value in `text-sm` `text-primary`, inline, and 8px away a tertiary `xs` `ButtonUtility` with `copy-01`. On copying, the icon changes to `check` for 1.5 s. A long value breaks at any point rather than leave its box.

**Accessibility.** The button is called "Copy" and shows that name in its tooltip. The value is normal text: it can be selected and copied by hand. On copying, the screen reader announces "Copied" or that it was not possible; with a `CopyTooltip` on the page, only that one says it.
