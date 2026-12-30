---
description: "Full scene of 1920×1080 (or wider) for the moments without a game: starting, break, end of the stream and offline."
astroNote: "Without `scale` it measures its container, and the countdown keeps time: that is why it uses `client:load`. With `scale` and no countdown it does not need JavaScript and you can remove the directive."
---

**When to use it.** As a full-screen browser source in OBS, one scene per type. Without `scale` it adjusts to the available width (in OBS, at 1920, it is 1:1); with `scale` it measures `width × scale`. For screens that are not 16:9, `width` widens the canvas: for 3440×1440, `width={2580}` with `scale={4/3}`. The grid and the footer reach the edges, and the central block stays centred and the same size. It only accepts whole numbers of at least 1920; any other value is treated as 1920. The default texts have one dry joke per scene and no more.

**Composition.** Background in `bg-primary` with a `border-secondary` grid that fades towards the edges, status badge, headline in Bricolage Grotesque and a footer with channel, next date and link. The countdown is in Geist with tabular figures, not in Bricolage, so that it does not jiggle as the seconds change. `onEnd` tells you when it gets to 00:00.

**With the chat beside it.** `aside` takes 640 px on the right, and the title and the countdown move to the left, with the headline at 104px. For the chat: `<ChatBox size="lg" width="100%" height="100%" />`. `facts` are up to three facts (`{ label, value }`) that replace the footer of `channel`, `next` and `handle`.

**Avoid.** Putting more than one piece of schedule information in the footer. Changing the headline to more than 24 characters: at 152px, two lines already take up half the screen. Using indigo anywhere other than the dot of the badge.

**In the package.** It is a server component: the text comes in the HTML, and only the canvas (which measures the container) and the countdown are client ones. Without `scale`, the content waits for the first measurement so that it does not flash at its real size. The headline is an `<h1>`: the scene is a whole page.
