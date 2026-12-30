---
description: "Countdown in mm:ss format (h:mm:ss if it is over an hour), with an optional label below."
---

**When to use it.** Inside `StreamScene` or on its own in an overlay. It gets to 00:00 and stays there. To do something at that point, such as changing scene, use `onEnd`.

**Detail.** The figures are in Geist semibold with `tabular-nums`. Bricolage Grotesque has figures of varying width and the counter would shake every second. It has `role="timer"` and `aria-live="off"`, so that a screen reader does not read every tick.

**No background.** As in the guide, the countdown has no background of its own: it goes over the scene or the video. Its figures are those of the dark theme, so they cannot be read on a light background; always put it over something dark.

**Avoid.** Using it as a clock for the current time. Showing it without a label when there are two counters on screen.

**In the package.** It is a client component: it checks the clock every second, so it does not fall behind even if the page freezes. With `paused`, a countdown from `seconds` later carries on from where it was, and one to `target` jumps to the time that is really left. It starts again if `seconds`, `target` or `now` change. `onEnd` is called once per countdown, even if the time of `target` had already passed when the page opened, and never with `now`. With `target` and no `now`, the server and the browser may render a different second, and that does not raise a hydration error.
