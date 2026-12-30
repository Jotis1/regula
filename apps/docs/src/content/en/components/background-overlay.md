---
description: "Dark, gradient or transparent backdrop, with blur, over an image or a composition."
---

**Visual.** It follows the Figma (`Background overlay`, `4896:411056`): `bg-overlay` at 70% (the gradient is the same layer with a mask from 50% to 100%) and a `backdrop-blur` of 8 px.

**Use.** It fills its container (`absolute inset-0`), which has to be `relative`: put the image before it and the text after it, so that white text can be read over any photo. `Modal` and `Slideout` already have their own.

**Accessibility.** It is decorative (`aria-hidden`) and ignores the mouse. The contrast of the text on top depends on the backdrop: with `transparent`, check it.
