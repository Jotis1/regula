---
description: "Testimonial over a photo: the quote, the stars and the person in a glass panel, floating or at full width."
---

**Visual.** The one in the Figma file (`_Quote image bottom panel`, `1376:1163`): the panel at the bottom, with an 18 radius and apart from the edge (`floating`) or at full width, with the quote in Bricolage (`display-xs` in `md`, `text-lg` in `sm`), the white stars (`Rating color="white"`), the name, the job title and the company, and the arrows in circles, each one only if you pass its function. The glass is `bg-overlay/60` with blur: the one in the Figma file, translucent white, does not give white text enough contrast over a light photo.

**Use.** On the home page or the pricing page, on its own or in a `Carousel` (with `arrowVariant` for the arrows of the Figma file: in a circle with an arrow, or long with no circle).

**Accessibility.** A `figure` with the quote in a `blockquote` and the person in a `figcaption`; the stars are an image with their value ("5 out of 5"). The background photo, if it is decorative, with `alt=""`.
