---
description: "Phone with a screenshot or an interface on its screen, under the status bar."
---

**Visual.** The one in the Figma (`iPhone mockup`, `1869:445841`), 418 × 852 at most, and it shrinks: the frame of the Figma in SVG (edges, buttons, antennas, camera and speaker), the status bar and the home indicator in the colour of the text, and the 375 × 812 screen starting under the status bar.

**Use.** To show the mobile app, on its own or next to a `LaptopMockup`. Screenshots 375 wide.

**Screenshots.** One for each theme, `src` and `srcDark`, with at least twice as many pixels as their space ([BKG-003](/standards/backgrounds/#bkg-003)). With `loading="lazy"` only the one on show is downloaded.

**Accessibility.** The phone is decorative: with `src`, the image and its `alt` are all that screen readers announce. Content that is only a sample needs `inert`: the screen does not scroll, and a button that does not fit would get the focus without being seen. For an interface that people use, `BrowserFrame`.
