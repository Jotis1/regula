---
description: "Floating, temporary notice (toast) after a user action, 320px wide."
astroNote: "`onClose` is a function and closing on its own needs JavaScript: use it inside a `.tsx` island with `client:load`."
---

**Visual.** The props are those of `Alert`. `shadow-lg` shadow and `border-secondary_alt` border.

**Closing on its own.** If it has `onClose`, it calls it after 6 s, or after 10 s if it has `actions`. The timer stops while the mouse is over it or the focus is inside, so that there is time to read it. `autoClose` changes the milliseconds or, with `false`, turns it off (an extension of the guide).

**Placement.** The component is the notice; placing it at the bottom right and stacking several is up to the app, for example with a `fixed bottom-4 right-4 flex flex-col gap-3` container.

**Accessibility.** Like `Alert`: `status`, or `alert` if it is an error. With actions it takes longer to close, to give time to choose. Whatever it offers must also be possible somewhere else.

**Image, avatar and progress.** The types of the Figma besides the ones with an icon:
- `image`: URL or node, decorative. On the left and 160px wide when the notice is 448px or wider; at the top, 160px high, in a narrower one (container query).
- `avatar` (props of `Avatar`) in place of the icon, with `time` next to the title: a message from someone.
- `progress` (0 to 100): a bar with the percentage under the text, announced as a `progressbar` named by the title (or by `progressLabel`). Without `icon`, it has `upload-cloud-02` in a `modern` square.

**Width.** With `image` or `avatar` the maximum width goes up to 560px.

**Standard.** For the result of an action ([CMP-007](/standards/components/#cmp-007)).
