---
description: "Renders a piece at its real width and shrinks it to fit in a box, like the preview of a 1920px scene."
---

**When.** To show at a small size something that only exists at a large one: a 1920×1080 Stream scene, a canvas, a whole screen. The content is really rendered at its width and then shrunk; it is not an image. Pieces that already have their own scale (`StreamScene` and `ChannelBanner` with `scale`) do not need it.

**Inside a mockup.** Without `box`, it fills its container and shrinks with it: `<PhoneMockup><ScaledPreview width={375}>…`. The container has to have a width of its own. If it has no height, `contentHeight` provides it.

**Visual.** A box the size of `box` and, inside it, the content at `width` with `transform: scale()` from the top left corner. Without `scale`, it uses the largest one that fits the width of the box, never above 1: it shrinks, it does not enlarge. With `contentHeight`, it also makes sure that the height is not exceeded. Whatever goes past the box is cut off.

**Accessibility.** The content is still the real one, with its text and its links. If it is only a sample, wrap it in a container with `aria-hidden` and `inert`, as in the cards of `/components/`.

**Details.** The calculation measures nothing, even without `box`: CSS does it, so it is rendered on the server, without JavaScript. It comes from the `Scaled` of Scaena's sources screen.
