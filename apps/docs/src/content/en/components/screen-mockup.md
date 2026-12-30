---
description: "Screen mockup to show a screenshot or an interface: a 3:2 screen with a dark edge or a modern frame."
---

**Visual.** Those of the Figma: `Screen mockup 3:2` (`1293:158480`), a 3:2 screen with a radius of 8 and a 4 px edge in `bg-primary-solid` over the `shadow-2xl` shadow; `Modern screen mockup` (`8268:120483`), three layers (`border-secondary_alt` border and `shadow-lg`, inner shadow, and the `utility-neutral-200` frame with a radius of 24). They shrink with the container.

**Use.** On home pages and product pages, with a screenshot (`src` and `alt`) or with components inside (like the example, shrunk with `ScaledPreview`). For a browser with its bar, `BrowserFrame`.

**Screenshots.** One for each theme, `src` and `srcDark`, with at least twice as many pixels as their space ([BKG-003](/standards/backgrounds/#bkg-003)). The browser downloads both, except with `loading="lazy"`, which only downloads the one on show, and when it is close.

**Accessibility.** The frame is decorative: with `src`, the image and its `alt` are all that screen readers announce. With `children`, whatever you put in is read. Content that is only a sample needs `inert`: the screen does not scroll, and a button that does not fit would get the focus without being seen. For an interface that people use, `BrowserFrame`.
