---
description: "Laptop with a screenshot or an interface on its screen."
---

**Visual.** The one in the Figma (`Macbook Pro mockup`, `1316:213`), 1024 × 598 at its widest, and it shrinks: a black lid with the camera and the lettering, an aluminium base and a shadow. The screen takes the box from the Figma (101.9/18.5 of 828.6 × 517.1). The Figma has it as a bitmap (almost 1 MB); here it is drawn in SVG to the same measurements, in the colours of the device, which do not change with the theme.

**Use.** On the home page or in a product section, with a desktop screenshot (1.6 ratio) or components inside.

**Screenshots.** One for each theme, `src` and `srcDark`, with at least twice the pixels of their space ([BKG-003](/standards/backgrounds/#bkg-003)). With `loading="lazy"` only the one in view is downloaded.

**Accessibility.** The laptop is decorative: with `src`, the image and its `alt` are all that screen readers announce. Content that is only for show goes with `inert`: the screen does not scroll, and a button that does not fit would get the focus without being seen. For an interface that people use, `BrowserFrame`.
