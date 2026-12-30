---
description: "Box to write and send a message: the usual one, the minimal one-line version, the one with a text area or the advanced one with a bar."
astroNote: "`onSend` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Variants.** The ones in the Figma (`Message action`, `9206:602532`): `minimal` (one line with the send button beside it), `textarea` (microphone at the top; attach, emoji and "Send" at the bottom) and `advanced` (microphone, and a bar with `toolbar` on the left, such as a person picker, and "Shortcuts" and "Attach" on the right). Each button only appears if you pass its function. Enter sends and Shift+Enter breaks the line; on a touch screen, Enter breaks the line and the button sends. The Send button is disabled when the field is empty and there are no attachments.

**The text, held by the app.** With `value` and `onChange` the app holds the text, so `onEmoji` and `onVoice` can add to it. After sending, `onChange` receives an empty text. To start with a draft, `defaultValue` is enough.

**Attachments.** `attachments` is what goes with the message, above the text: some tags, some thumbnails. With something in it, the message can be sent without writing anything, and `onSend` receives an empty text. Drawing them, removing them and emptying them after sending is up to the app.

**Height.** The field grows with the text up to eight lines; after that it scrolls inside.

**Details.** It sends the text without spaces at the sides. While an input method (IME) is composing, Enter confirms the word and does not send. `labels.attach` changes the accessible name of the attach button.
