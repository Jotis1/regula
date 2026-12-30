---
description: "Points out an area with a selection frame and a short note, for example after a change."
astroNote: "It wraps some content and renders on the server: it does not need JavaScript. To turn it on and off with the state of the page, use it in an island with `client:load`."
---

**When.** To draw attention to a specific area after a change: a button that has just turned grey, a new field, the result of an action. One area at a time; the note, one short sentence.

**Avoid.** Tours with several steps and darkened backgrounds: `Spotlight` does not have them. Don't put anything essential in the note either, or any controls: it is text that is announced once.

**Visual.** Without `active` it only renders `children`. With `active`, a straight 1px frame in `border-brand`, 8px from the content, with a small white 8px square at each corner, like the selection in Figma, and the note in a `bg-primary_alt` bubble with `shadow-lg`, 8px from the frame, with semibold `text-xs` text.

**Motion.** When you turn it on, the frame is drawn from the top left corner and the note comes out right after: 300 ms in total. When you turn it off, both fade out. If it is already active on load, it is not animated, and with reduced motion everything is immediate.

**Accessibility.** The note is normal text, linked to the content with `aria-describedby`, and has `aria-live="polite"`: when `active` becomes true, a screen reader announces it. The frame is decorative and cannot be dragged. Focus and keyboard stay with the content, which does not move or mount again when you turn it on.

**Details.** The container is a block as wide as its content (`w-fit`). The note takes up no room on the page: it comes out beyond the content, so leave space around it or it will be cut off at the edge of a container with `overflow: hidden`.
