---
description: "Checkerboard background that shows transparency, to put behind anything with see-through parts."
---

**When.** Behind something with transparent parts, so that you can see that they are: the frame of a camera, a scene with a transparent background, the preview of a component. It is not a decorative background for a page: for that, `BackgroundPattern`.

**Visual.** Squares of `bg-secondary` on `bg-primary`, 8px in `sm` and 16px in `md`. It uses the background tokens, so it changes with the theme by itself: in dark, the squares take the colours of the dark theme. To see it always in dark, give it the `dark-mode` class, as the Stream samples do.

**Accessibility.** It is decorative: a `div` with no role or name. What it has inside is announced as usual. If everything inside is an inert sample, give it `aria-hidden` and `inert`, as in the cards on `/components/`.

**Details.** It works without JavaScript. It is the checkerboard of the cards on `/components/` (`sm`) and of the `CamFrame` example (`md`).
