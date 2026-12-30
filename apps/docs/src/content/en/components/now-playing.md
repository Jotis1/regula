---
description: "\"Now playing\" card with cover art, title, artist and a thin progress line."
---

**When to use it.** In a corner of the overlay while music is playing. Title and artist are cut off with an ellipsis on a single line. The progress bar is 3px high, against the bottom edge, and does not move on its own: it advances when it receives a new value. While the length of the song is not known, it does not appear. If the cover does not load, the volume icon stays in its place.

**Avoid.** Equalisers or dancing notes: the system does not animate for decoration. Playing music that is not licensed for live streams: the card does not fix that.

**Extensions of the guide.** `labels` replaces "Now playing", "Paused" and the name of the bar ("Song progress").

**Accessibility.** The cover is decorative (`alt=""`): the title already says what is playing. The bar is a `progressbar` with a name.
