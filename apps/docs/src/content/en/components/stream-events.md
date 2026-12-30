---
description: "List of the latest events of the Twitch and YouTube channel, with icon, user, detail and relative time. The big ones stand out."
---

**When to use it.** On one side of the overlay, as a memory of what has just happened once the alerts have gone. The 18 types of event share icon and label with `StreamAlert`. The detail is generated for you (for example, "Donation - €5.00", "Incoming raid - 1,284", "Points redeemed - Hydrate"); `detail` replaces it, `labels` changes the texts of each type and `locale` the format of the figures, as in `StreamAlert`. With `animate`, only the first row is animated in.

**The big ones.** The events that would be an `lg` alert (a raid, 10 gifts, 1,000 bits, 50 euros) have a brand background, each in its own box, so that two in a row do not run together.

**Several platforms.** With `platform`, the row has its logo in white.

**Avoid.** More than seven rows: it is a list to take in at a glance, not a history. Showing the absolute time: "2 min ago" is understood at once, "21:43" has to be worked out.

**Rows that are kept.** Each row is recognised by its `id` (an extension of the guide) or, if it has none, by its type, user and figure. When an event arrives at the top, only that row is mounted and animated; the others do not move. If it is the same as an earlier one, the one that comes in is the new one. `time` is text: the app decides when it goes from "now" to "1 min".

**Accessibility.** It is a list (`<ul>`) named by its title.
