---
description: "Horizontal divider, on its own or with text or a button in the middle."
---

**Actions.** The Figma types with a button (`Content divider`, `1252:126874`): `children` takes a `Button` ("Add"), an icon-only `Button` or a `ButtonGroup` (previous, new and next with icons, or "View all / Active / Inactive"), in any of the three variants.

**Use.** "or continue with" in sign-in forms, dates in long lists, "Load more" at the end of a list. Without text, it is just a `border-secondary` line. A long text wraps, centred, and in `fill` the band grows with it.

**Details.** It works without JavaScript. With no content it is a separator for screen readers (`role="separator"`); with text or a button, the lines are decorative and only what is in the middle is read. If you pass `children`, `label` is not rendered.
