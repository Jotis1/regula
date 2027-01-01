---
description: "Live stream chat for an overlay, from Twitch and YouTube at once: badges, emotes, Super Chats, replies and announcements."
---

**When to use it.** In OBS, as a browser source. Messages are set at 20/30px, meant to be read over video at 1080p; `size="lg"` is for a scene of 1920 px and `sm`, for a panel. The name uses the `utility-<hue>-700` scale (`tone`: `brand`, `sky`, `emerald`, `pink`, `purple`, `orange`, `indigo`, `neutral`), always in semibold and followed by a colon, so colour is not the only thing that sets it apart from the text.

**Translucent.** `translucent` mixes the background, at 90%, with transparency and applies `backdrop-blur-lg`: that way even the faintest text can be read over white. If the browser does not support `color-mix`, it stays solid. In an old OBS, use the solid one.

**Types of message.** `type` says what it is: `message` (default), `highlight` (paid for with points), `announcement`, `superChat` (with `amount` and `currency`), `event` (with `event`, which sets the icon, and `text`, which tells what happened) and `deleted`. Each one has its own label, not just a colour. The text of a deleted message is not kept on the page.

**Replies and first message.** `replyTo` (`{ user, text }`) shows above, on one line, who it is replying to. `first` points out that it is somebody's first message in the channel. Both can be added to `highlight` and `announcement`.

**Several platforms.** Put the messages from each one together in `messages` and set `platform` (`twitch` or `youtube`): its logo appears, in white, before the name. If you stream on only one, leave it out.

**Emotes.** `emotes` is an object with the name of each emote and its image: `{ url, still?, width?, height?, overlay? }`. Each word of the text that is a whole name is replaced by its image, and a message with only emotes shows them larger. `still` is the version that does not move, for people who ask for less motion. `width` and `height` keep its place while it loads. `overlay` is drawn on top of the previous emote. If the image does not load, its name is shown.

**7TV emotes.** Your app requests the set from `https://7tv.io/v3/emote-sets/<id>` and passes it to `sevenTvEmotes`, which returns the object for `emotes`. Regula does not request anything on its own. The images do load from the 7TV servers, which see the IP of whoever opens the page: in OBS it is yours, but if you put the chat on a website, tell its visitors.

**Motion.** With `animate`, a new message makes room for itself in 250 ms and the others move up with it. With reduced motion, it only fades in.

**Links.** Addresses that start with `http://`, `https://` or `www.` are underlined and in the brand colour, without the punctuation at the end ("look at https://jotis.me." marks `https://jotis.me`). They are marked but cannot be pressed: in OBS there is no click, and opening whatever anyone in the audience writes is an open door to phishing. They are still plain text. `jotis.me` without `www.` or a protocol is not marked, so that "v1.2" is not mistaken for an address.

**Name and badges.** The badges, the name and the colon always stay together on the same line, with the badges centred on the height of the name. A long message wraps after the name, and a name that does not fit on the line ends in an ellipsis.

**Selectable.** With `onSelect`, each message with an `id` is a button that calls `onSelect` with the message, except events and deleted ones. The list scrolls: it starts at the newest and you can go up to the ones that do not fit, with the keyboard too. `selectable: false` leaves out a particular one (a bot). Without `onSelect`, the chat is read-only, as in an overlay.

**Paused while you choose.** With `onSelect`, the chat stops while the mouse is over it or the keyboard focus is inside, so that the message does not move just before the click. If others arrive, it says so at the bottom ("Chat paused", `labels.paused`), and on leaving they all appear. A deleted message does go straight away. It does not stop with a finger. In Astro it needs to be in an island.

**What the click does.** In a control panel, a message that can be pressed may make people think that it will be deleted or that its author will be banned. That is why each selectable message has on its right the pin from `StreamPinnedMessage` with "Highlight". With a mouse it appears on hover or on focus, and it always takes up its space, so the text does not move. On touch screens, which have no hover, the pin is always shown on its own, and in a chat narrower than 384 px it has no text either, to leave room for the name. The one in `selectedId` has `aria-pressed`, the 2px line in `fg-brand-primary` from the highlighted lines of `CodeSnippet` over a brand background, and the mark "Highlighted". The background is `bg-brand-primary` at 15% and not `bg-brand-primary_alt`, because the chat is always dark and there that token is the same grey as the chat. The accessible name starts with the action: "Highlight the message from lucia_88: Have you looked behind the painting?". If people choose for another reason, change the texts with `labels` and the pin with `selectIcon`.

**Moderating.** Each message is a button, and a button cannot have others inside. Choose the message, and put the actions in a bar below the chat, with its place always reserved so that the chat does not change height. In a fast chat, keep the last 200 messages and set `announce={false}`: a screen reader cannot read them all.

```tsx
<ChatBox
	size="sm"
	messages={messages}
	onSelect={setPicked}
	selectedId={picked?.id}
	selectIcon={Shield01}
	labels={{ select: "Moderate", selected: "Chosen", selectName: (_, user) => `Moderate the message from ${user}` }}
/>
<div className="flex min-h-9 flex-wrap items-center gap-2">
	{picked ? (
		<>
			<p className="text-sm text-secondary">Message from {picked.user}</p>
			<Button size="sm" onClick={pin}>Pin</Button>
			<Button size="sm" hierarchy="secondary" onClick={remove}>Delete</Button>
			<Button size="sm" hierarchy="secondary" onClick={silence}>Mute</Button>
		</>
	) : (
		<p className="text-sm text-tertiary">Choose a message to moderate it.</p>
	)}
</div>
```

**Avoid.** Going over 12 visible messages. Names in any colour you like: use the hues of the system, or the chat will look like a box of felt-tips. Rendering `text` as HTML: it is plain text.

**Messages that are kept.** Each message is recognised by its `id` or, if it has none, by user and text. In a sliding window (one comes in and the oldest goes out) only the new one is mounted and animated. Two equal messages from the same person cannot be told apart without an `id`: use the one the platform gives.

**Extensions of the guide.** `onSelect`, `selectedId`, `selectable` and `labels`, to choose a message from a control panel (to highlight it on screen, for example); `announce`; the marked links, the types of message, the platforms, the emotes and `size`.

**Differences from the guide.** `text` is text (`string`), not a node: it comes from the audience. The colon after the name is real text and not a CSS decoration, so that any screen reader can read it. The translucent version mixes the colour in `oklab` (the guide, in `srgb`): when mixing with transparent, the colour comes out the same.

**Accessibility.** It is a log (`role="log"`, `aria-live="polite"`) called "Stream chat" (change it with `aria-label`). A screen reader reads each new message; in a fast chat next to something else, `announce={false}` keeps it quiet.
