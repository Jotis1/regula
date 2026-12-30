---
description: "Panel with free content that opens when a button is pressed."
astroNote: "The button and the panel go together in a `.tsx`, with `client:load`."
---

**When.** For something short that is not worth covering the page for: a form with one or two fields, some options, an explanation with a link. A list of actions goes in `Dropdown`; a sentence that explains a control, in `Tooltip`; more about a link, in `HoverCard`; a decision that has to be made before going on, in `Modal`.

**Don't.** Don't open a panel from another panel, and don't put a long form in it: that is what `Slideout` is for.

**Behaviour.** It opens when the button is pressed, and the focus moves inside. Escape or pressing outside closes it, and the focus goes back to the button. If it does not fit on its side, it comes out on the opposite one, and it is never wider than the window.

**The trigger.** It has to pass `ref` and props to the DOM, as `Button` does. To close it from inside, for example when the form is sent, control `open`.

**Motion.** It comes out of the button and goes back towards it in 160 ms.
