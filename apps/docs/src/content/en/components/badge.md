---
description: "Label for a status or category in one or two words, next to a name or in a table cell."
astroNote: "With `onRemove` it needs a function: wrap it in a `.tsx` and use it as a `client:load` island."
captions:
  "El estado no debe depender solo del color: la palabra (\"Pagado\", \"Vencido\") es obligatoria.": "The status must not depend on colour alone: the word (\"Paid\", \"Overdue\") is required."
  "Nada de frases.": "No sentences."
---

**Removing it.** The X has a touch area of 24px. When a badge is removed with the keyboard, the focus moves to the X of the next one or, if it was the last, to that of the previous one. When the only one left is removed, you decide where the focus goes.

**Padding.** With a flag or an avatar in front, with just an icon at the end and with only an icon, the badge uses the padding of its variant in the Figma (`Badge`, `1046:3819`): the gap on the side of the drawing is narrower than the one on the side of the text.

**Colours.** They use the utility scale: `-50` background, `-200` border, `-700` text, `-500` dot. The status must not depend on colour alone: the word ("Paid", "Overdue") is required.

**Don't.** No sentences. If you need more than three words, it is an `Alert` or a supporting text. A text that does not fit is cut off with an ellipsis.

**Difference from the preview in the guide.** In the preview, the `modern` badge has its background and text in its colour, because in the guide's style sheet the colour rule overrides the `modern` one. Here we follow the card: `modern` is white (`bg-primary`, `text-secondary`) with a shadow, and only the dot has the colour.
