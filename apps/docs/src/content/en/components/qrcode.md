---
description: "QR code of a text or a link, in SVG and with an optional icon in the centre."
---

**When.** To pass something from a screen to a phone: turning on two-step verification, opening a link from a live stream.

**Never on its own.** People who are already on their phone cannot scan their own screen. Put the link next to it, or the key with `CopyValue`.

**Always black on white.** In dark too, and with its white margin: many scanners cannot find a code that is inverted or has no margin. Do not change it with `className`.

**With an icon.** The code gets denser so that it can still be read with the centre covered. The icon takes up 20% of the width at most.

**Limits.** The longer the text, the finer the drawing: above about 150 characters, increase `size`. If the text does not fit in a code (about 2,300 characters), a notice appears in its place.

**Privacy.** The code is generated on the page itself: the text is not sent anywhere.
