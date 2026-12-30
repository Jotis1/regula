---
description: "Icon of an app in the suite: a tile with the first two letters of the name (uppercase + lowercase) and a tilde below, in the hue of the app (a nod to Spanish). All of them are built the same way, like a family; only the colour changes."
---

**Variants.** `default`: `{hue}-950` background, uppercase letter in `{hue}-300`, lowercase letter and tilde in `{hue}-500`. `solid`: `{hue}-600` background, white letters, no tilde. `light`: `{hue}-50` background, 1px `{hue}-200` border, letters in `{hue}-800` / `{hue}-600`. `mono`: `zinc-950` background, white and `zinc-400`. Below 20px, if you do not pass `variant`, you get `solid`; the tilde is only drawn from 32px.

**Construction.** The bottom left corner is almost square; the other three have a radius of 22.5% of the side. Bricolage Grotesque 600 (optical size 14) at 47% of the side, tracking −3%, centred by its advance box. The tilde is symmetrical and has a fixed size (40/128 long), the same in every app. The component draws the letters as curves, so it does not depend on the font being loaded.

**With the name next to it.** Pass `label=""`: the icon becomes decorative and a screen reader does not read the name twice.

**Don't.** No gradients, shadows, outlined letters, three letters or pictograms inside. Don't change the shape of the tilde. The hue of the app stays in the icon: the interface is still in `brand`.
