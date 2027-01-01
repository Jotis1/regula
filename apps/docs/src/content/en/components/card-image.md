---
description: "Image of a card, from side to side and with its corners."
---

**Use.** It goes inside [`Card`](/components/card/), almost always first. It takes the image as its child: an `<img>`, the one of `next/image` with `fill`, or the one of `astro:assets`. It fills its place and is cropped at the sides or at the top and bottom.

**Accessibility.** The `alt` belongs to your image. If it is only decoration, `alt=""`.

**Details.** It works without JavaScript. It is 16:9; for another shape, `className="aspect-square"`. At the very top or bottom it follows the corners of the card; between other parts it is straight.
