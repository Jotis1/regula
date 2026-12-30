---
description: "Status pill of the channel: live, rerun or offline, with viewers, time on air and category."
---

**When to use it.** In the header of the overlay or on a page of the channel's own. The dot has the colour of the status (`fg-success-secondary`, `fg-warning-secondary`, `fg-quaternary`) and always goes with the word. Viewers and time only show in `live`. If it does not fit on one line, it wraps onto several. Red is not used for "live": in the system, red means error.

**Several platforms.** With `viewers={{ twitch: 842, youtube: 516 }}` it shows the sum and, next to it, the figure for each one with its logo in white. With only one there is no breakdown.

**Avoid.** Showing the viewer figure if you would rather keep it to yourself: leave out `viewers`.

**Extensions of the guide.** `labels` replaces its texts: `live`, `rerun`, `offline` and the ones only screen readers hear, `viewers` ("viewers") and `uptime` ("on air").

**Accessibility.** The status word is a status region: a screen reader announces when the stream starts or ends, and not every change in viewers or time. The figures use tabular numbers, and a screen reader hears "1,284 viewers" and "2:14:05 on air", not just the numbers.
