---
description: "Alert for a Twitch or YouTube event: a pill, a card or a large one, depending on what happens."
---

**When to use it.** In OBS, as a browser source with a transparent background, one at a time and in a queue. The icon goes on `bg-brand-solid` for every type: the label and the icon tell you the type, not the colour. The default texts carry the voice of the suite; if the event deserves something better, pass it in `detail`.

**Types.** From Twitch: `follow`, `sub`, `resub`, `gift`, `raid`, `bits`, `redemption`, `streak`, `charity` and `hype`. From YouTube: `subscriber`, `member`, `milestone`, `memberGift`, `superChat`, `superSticker` and `jewels`. From either: `donation`.

**Size.** Without `size`, the event decides, so that a raid does not weigh the same as a follower. `sm` is a one-line pill: follower, YouTube subscriber, redemption and streak, if they come with no message. `lg` is 640 px wide, with the figure as the biggest thing: raid, hype train, 10 gifts or more, 1,000 bits or more and 50 euros or more. Everything else is `md`, 480 px wide. The 50 only counts in euros: with another currency, set `size` if you want the large one. If you set `size="sm"` by hand, the message is not shown.

**Several platforms.** With `platform`, its logo shows in white. If you stream on only one, leave it out.

**Motion.** `motion="enter"` comes in with a fade and an 8px rise in 250 ms, while the figure counts up from zero; `motion="exit"` goes out in 200 ms. With `prefers-reduced-motion` there is only a fade, and the figure is already there.

**Avoid.** More than one alert at a time. A colour for each type of event. Exclamation marks, unless the event is really good. Viewer messages that nobody has moderated: `message` is painted as it is.

**Entrance without JavaScript.** The entrance comes from CSS (`@starting-style`) and shows when the card mounts: to show the next alert in the queue, mount it with another `key`. The exit is a transition when `motion` changes to `exit`; remove the card after 200 ms. The queue is up to the overlay app, not the component.

**Differences from the guide.** `message` is text (`string`) and not a node: it comes from the public, and the type itself stops you passing markup.

**In another language.** `labels` changes, for each type, the name, what the figure counts and the sentence: `labels={{ raid: { name: "Raid", unit: (n) => (n === 1 ? "viewer" : "viewers") } }}`. Anything you leave out stays in Spanish. For English they are ready-made: `labels={streamEventsEn}`, which the package exports, and `locale="en-GB"` so that the figure reads "1,284". `label` and `detail`, which belong to one particular alert, win over `labels`.

**Extensions of the guide.** `labels`, the three sizes, the platform, the currency and the types that are not among the seven in the guide. `reward`, the reward of a redemption, is plain text.

**Accessibility.** It is a status region (`role="status"`, `aria-live="polite"`): a screen reader announces each new alert, with the final figure from the start.
