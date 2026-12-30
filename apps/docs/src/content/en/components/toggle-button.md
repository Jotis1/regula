---
description: "Button that stays pressed, to turn a tool or a mark on and off."
---

**When.** For something that is turned on and off where it is used: bold, favourite, mute. A setting with its label beside it goes in `Toggle`; several tools together, in `ButtonGroup` with `selection="multiple"` ([CMP-008](/standards/components/#cmp-008)).

**Like, favourite, saved.** With `fill`, turning it on fills the icon with that colour and the grey background does not show: `red` for a heart, `amber` for a star and `brand` for a bookmark. Use it with icons that have a closed shape, because a filled "B" says nothing. An icon on its own has no box, and it can have its counter beside it as text. The icon grows for a moment when somebody turns it on, not when the page loads.

**Don't.** Don't change the text when it is pressed: "Mute" turning into "Muted" is read as "Muted, pressed".

**Accessibility.** Its state is in `aria-pressed` and its name does not change.
