---
description: "Camera frame with an empty inside, so that OBS puts the camera underneath, with a label for name and status."
---

**When to use it.** In the live stream overlay, over the video source. The frame is a 2px border in `border-primary` with `radius-2xl` and no background. The label goes at the bottom left in `bg-primary_alt`; `live` adds the green dot and the word "Live", never the colour alone.

**Avoid.** Giving the frame a background: it would cover the camera. More than one label per frame. Corners other than `radius-2xl`, the one used by the floating cards of the system.

**Extensions of the guide.** `labels.live` changes "Live". Note: `role` is the text next to the name, not an ARIA role.
