---
description: "Square button with the X, to close modals, alerts and notifications."
astroNote: "To close something it needs `onClick`: use it inside the interactive component that contains it."
---

**When.** To close or dismiss something that is on top or that tells you something: a modal, a panel, a notification. It goes at the top right, `spacing-xl` from the edge. Components that can be closed, such as `Modal`, `Alert` or `Banner`, already include it. To remove a tag use `Tag`, and to cancel an action, a `Button` with its text.

**Visual.** Icon in `fg-quaternary`; on hover, `bg-primary_hover` background. Disabled, at 50%.

**Accessibility.** It is a `<button>` that is read out as "Close". If there are several in view, say what each one closes: `label="Close notice"` ("Close notice").
