---
description: "Group of social buttons: in a column at full width, or in a row with only the logos."
---

**Visual.** The one in the Figma file (`Social button group`, `1256:132638`): in a column, full-width buttons; in a row, logo-only buttons that share the width equally, with 12 px between them.

**Use.** On the sign-in and sign-up pages, above or below the form, with a `ContentDivider` ("or") to separate them. In a row, use `iconOnly` buttons.

**Accessibility.** It is a `role="group"`; with `label`, screen readers announce it ("Sign in with"). Each button has its name even if it only shows the logo.
