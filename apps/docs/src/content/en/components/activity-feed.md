---
description: "Chronological list of what has happened: who did what and when."
---

**Visual.** 40px avatar, author in `text-sm-semibold` and `text-secondary`, time in `text-xs` and `text-tertiary`, text in `text-tertiary`. Unread: `fg-success-secondary` dot.

**Use.** The history of an item (with `divider="connector"`) or a notification centre (with lines between them).

**Details.** It works without JavaScript. Without `avatar` it shows the initials of the first name and surname. It is an ordered list (`<ol>`). The "unread" dot carries that text for screen readers.

**Messages (`type="messages"`).** The author in `text-sm-medium` with the time next to it, the username (`handle`, "@trillian") below, and the text in a bubble with a `border-secondary` border and a square top left corner.

**Supporting elements (`supporting`).** Under the text, one of three:
- `{ type: "tags", tags }`: `Tag` tags;
- `{ type: "file", name, size, icon }`: a file with its name and size. The icon is passed as a node, such as `<FileIcon type="pdf" />` from `@untitledui/file-icons`; without it, a generic one in a box, as in `FileAttachment`;
- `{ type: "text", text }`: a text in a box, such as a reply.

**Supporting elements in messages.** In `messages`, an item with `supporting` shows it instead of the bubble.
