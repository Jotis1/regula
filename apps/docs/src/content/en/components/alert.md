---
description: "Notice on the page about something that affects what the user is looking at."
astroNote: "With `onClose` or actions that do something, it needs functions: wrap it in a `.tsx` and use it as a `client:load` island."
---

**Visual.** `bg-primary_alt`, `border-primary` border, `radius-xl`, `shadow-xs`, outline `FeaturedIcon`. The colour goes only on the icon: the text stays in `text-secondary` / `text-tertiary`.

**Accessibility.** Errors are announced straight away (`role="alert"`); the rest, without interrupting (`role="status"`). The icon changes with the colour, so the status does not depend on colour alone. The X is called "Dismiss" (change it with `labels.close`).

**Details.** Without `icon`, each colour brings its own: `info-circle` (grey and brand), `check-circle`, `alert-triangle` and `alert-circle`. Buttons that do not fit wrap onto another line, and a word longer than the box is split.

**Standard.** For what has to be read before going on ([CMP-007](/standards/components/#cmp-007)).
