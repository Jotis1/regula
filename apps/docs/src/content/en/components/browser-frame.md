---
description: "Browser frame to show a screen of the app inside a page: documentation, onboarding, presentations."
---

**Visual.** `radius-xl`, `border-secondary` border and `shadow-xl`. Bar in `bg-primary` (`minimal`: `bg-secondary`) with a line below; address in `bg-secondary`. The colours of the window buttons (#EE6A5F, #F5BD4F, #61C454) are fixed; the rest follows the theme.

**What goes inside.** Real components are the best choice: they are always up to date and change with the theme ([BKG-003](/standards/backgrounds/#bkg-003)).

**Screenshots.** One for each theme, `src` and `srcDark`, with at least twice as many pixels as their space. They take the whole width and keep their proportions; with `height`, they are seen from the top and cut at the bottom. With `loading="lazy"` only the one in view is downloaded.

**Address.** Without `url`, the bar is empty and keeps its shape: use it like that for a made-up app or one that is not on the web.

**Details.** It works without JavaScript (what you put inside may need its own islands). The bar is a mockup: its icons are not buttons, and they are hidden if the frame is narrower than 560px.

**Extension of the guide.** The content area is a region that takes the focus, named after the address in the bar or, without one, after the `alt`: if the screen does not fit (fixed height or narrow screen), it can be scrolled with the keyboard too. With a screenshot there is nothing to scroll, and it does not take the focus.
