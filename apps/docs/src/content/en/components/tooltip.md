---
description: "Dark bubble that explains a control when you hover over it or focus it."
astroNote: "The trigger has to be a React component (such as `Button`), not HTML from the Astro page: put `Tooltip` and its button together in a `.tsx` and use it with `client:load`."
---

**Visual.** Background `bg-primary-solid`, `radius-lg`, `shadow-lg`, 6px arrow.

**Don't.** Nothing essential inside a tooltip: on a phone there is no hover, and tapping the control does its own job without opening it. For help that opens when tapped, `HelpIcon`; for content that can be pressed, `Popover`; for a preview of what is behind a link, `HoverCard`.

**Behaviour.** It appears on the side set by `placement` (by default above the control, centred) and 10px away, on hover (after 300 ms) or when the keyboard reaches it; Escape closes it without moving the focus. The control is described by the text of the tooltip (`aria-describedby`). If it does not fit on its side, it goes on the opposite one, and it is never wider than the window. With `arrow="start"` or `"end"` the bubble lines up with the corner of the control, so that the arrow points at it.

**The trigger.** It has to be able to take the focus and pass `ref` and props to the DOM, like `Button`. An icon-only button also needs its `label`: the tooltip describes it, it does not name it.

**Details.** `open` keeps it fixed in line above the control (that is how it looks on this page).

**Motion.** It appears and disappears with a 100 ms fade. When you go from one element to another, the change is immediate.
