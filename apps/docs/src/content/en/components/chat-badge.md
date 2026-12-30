---
description: "Square chat badge: 29 from Twitch and YouTube, or the image the channel provides."
---

**When to use it.** Before the name in `ChatBox` and in any list of users. Each one has its icon and its name, so it does not depend on colour alone: the hue tells you the family and the icon, which one it is. The hues are the `utility-*` scales in dark (`-50` background, `-200` border, `-700` icon), the same recipe as `Badge`.

**Channel.** `broadcaster`, `verified`, `mod`, `leadMod`, `vip` and `artist`.

**Support.** `sub`, `founder`, `member`, `gifter`, `giftLeader`, `bits`, `bitsLeader`, `hype` and `charity`.

**Moments.** `predictions`, `moments` and `anniversary`.

**Platform.** `prime`, `turbo`, `noAudio`, `noVideo`, `bot`, `developer`, `extension`, `staff`, `admin`, `globalMod` and `ambassador`.

**Which platform they are from.** `member` is from YouTube. `broadcaster`, `verified`, `mod`, `gifter`, `anniversary` and `bot` work for both. The rest are from Twitch.

**Your own badges.** In `ChatBox`, `badges` takes the ones in the list mixed with yours: `["mod", { src: "/12-months.png", title: "12-month subscriber" }]`. A badge that is not in the list is not shown, so as not to say something false about the person writing.

**Emotes.** The system does not draw emotes: they are the channel's own art. Twitch asks for them at 28, 56 and 112 px, and for subscriber badges at 18, 36 and 72 px. Prepare them at those sizes and try them on the background of `ChatBox`, which is the real one.

**Avoid.** More than three badges per message. New hues that do not go through `utility-*`.

**Differences from the guide.** The badge has its own dark root (`dark-mode`): in the guide it did not, and outside `ChatBox`, on a light page, it came out in the light hues.

**Accessibility.** It is an image with a name ("Moderator", "VIP"…), which also appears on hover (`title`).
