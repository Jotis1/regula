---
description: "Message in a conversation, received or sent, with the nine types of the Figma, reactions, status and an actions panel."
---

**Types.** The nine of the Figma (`Message`, `1242:996`): `message`, `reply` (quote above), `file` (icon, name and size; with `href`, a link), `audio` (play, waveform and duration), `image` (with name and size below), `video` (`<video>` with controls, or a node), `link-preview` (image and link), `link` (card with title and description) and `typing`. The default is `message`.

**Reactions, status and actions.** `reactions` is a list under the bubble, each one with its counter; with `onReact` they are buttons with `aria-pressed`. On sent messages, `status` puts next to the time a check (sent), two checks in the brand colour (read) or the failure notice; with `onRetry`, the notice is a button, "Not sent. Try sending again". `actions` draws the dark bar of the Figma with one icon button per action (with its name).

**Visual.** `text-md-regular` bubble, padding 8/12. Received: `bg-secondary`, square top left corner. Sent: `bg-primary`, square top right corner. Both with a `border-secondary` border. Name `text-sm-medium` in `text-secondary`, time `text-xs` in `text-tertiary`.

**Use.** A chat, with another person or with an assistant. Keep AI replies short and in paragraphs; no endless lists inside a bubble.

**Details.** It works without JavaScript; only the `audio` player is an island. The "typing" dots are announced as "Typing" and only move if the system does not ask for reduced motion.
