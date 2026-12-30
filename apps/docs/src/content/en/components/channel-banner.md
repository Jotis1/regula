---
description: "Profile banner of 1200×480 with the name of the channel, a line of text and the stream schedule."
astroNote: "With `scale` it does not need JavaScript. Without `scale` it measures its container: use it with `client:load`."
---

**When to use it.** As the header image of the channel. Without `scale` it adjusts to the available width; with `scale={1}` it measures 1200×480 and can be exported as it is. It is an image that shrinks as a whole: at 360 px, on a phone, its texts cannot be read. Twitch crops the banner on phones and covers part of it with the avatar: the content leaves a margin of 120px on each side and the schedule goes on the right, inside that safe area.

**Avoid.** Putting text right against the edges. A schedule with more than four rows. For the image of the channel when offline (1920×1080), use `StreamScene` with `type="offline"`.

**Extensions of the guide.** `labels.schedule` changes the name of the schedule ("Stream schedule").

**Accessibility.** The name of the channel is an `<h2>` and the schedule is a list with a name.
