---
description: "Small icon-only button for toolbars, which says what it does in a tooltip."
astroNote: "The tooltip needs JavaScript: use it in an island with `client:load`."
---

**When to use it.** In toolbars and rows with several small actions that are clear from their icon: copy, edit, download, delete. For the main action of a view, a `Button`; to close, `CloseButton`.

**Visual.** Icon in `fg-quaternary` with 6px of padding and `radius-sm`. `secondary` has a `bg-primary` background, `border-primary` border and `shadow-xs-skeuomorphic`; `tertiary`, no background. On hover, `bg-primary_hover` background and `fg-quaternary_hover` icon. Disabled, at 50%.

**Behaviour.** On hover (after 300 ms) or when reached with the keyboard, it opens a tooltip with `label`; Escape closes it. When disabled, it does not respond or open the tooltip.

**Accessibility.** It is a `<button>` (or an `<a>` with `href`) with `label` as its accessible name, so a screen reader announces the action even though there is no visible text. The focus shows the focus ring.

**Standards.** The icon goes on its own only if it is recognised without thinking ([ICN-004](/standards/iconography/#icn-004)) and is the usual one for that action ([ICN-005](/standards/iconography/#icn-005)).
