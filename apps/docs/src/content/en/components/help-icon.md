---
description: "16px help icon that opens a tooltip on hover, focus or tap, next to a label or a field."
astroNote: "The tooltip needs JavaScript: use it in an island with `client:load`."
---

**When to use it.** Next to a label, a title or a field, to explain in one or two lines what it is or what it includes. If the user cannot fill in the field without the explanation, put it in its `hint`, which is always in view.

**Visual.** A button with the 16px `help-circle` icon in `fg-quaternary` (`fg-quaternary_hover` on hover) and the help cursor. The tooltip is that of `Tooltip`: `bg-primary-solid` bubble, `radius-lg`, a 6px arrow that points at the icon.

**Behaviour.** On hover (after 300 ms) or on reaching it with the keyboard, it opens the tooltip on the side given by `placement`; Escape closes it without moving the focus. On a touch screen it opens on tapping it, and closes on tapping again or outside. Its touch area is 24px, larger than the icon. If the tooltip does not fit, it goes on the opposite side.

**Accessibility.** It is a `<button>` named "Help: &lt;title&gt;", so it is in the Tab order and a screen reader announces what it is for; the tooltip describes it (`aria-describedby`). The focus shows the focus ring.
