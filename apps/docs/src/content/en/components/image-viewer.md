---
description: "One or more images at full screen, with zoom and a way to move between them."
astroNote: "`onClose` cannot cross from Astro to an island: put the button that opens it and the viewer together in a `.tsx` with `client:load`."
---

**When.** To get a good look at a screenshot, a receipt or a photo. You open it, from a thumbnail, a table or a message. To move through images inside the page, `Carousel`; to compare two, `CompareSlider`.

**Zoom.** A click, a double tap or the magnifying glass button go from the whole image to its real size; with two fingers it zooms in gradually. When zoomed in, you can drag it. If the image already fits at its real size, there is no magnifying glass.

**Keyboard.** The arrows move between images and, when the image is zoomed in, move it. Escape closes and the focus returns to where it was. It also closes on a press outside the image.

**With a finger.** Swiping goes to the next or the previous one. With a single image there are no arrows and no counter.

**Loading.** The images on either side are requested in advance. If one does not load, a message appears with its `alt`, so always write what it shows.

**Motion.** The zoom takes 260 ms and can be interrupted. The background is dark in both themes.
