---
description: "Text that stands out as if someone had selected it, with a handle on each side."
astroNote: "Without a directive it is already highlighted; to highlight it live with `active` you need `client:visible`."
---

**When.** For a few words that have to stick: the end of a headline or the key sentence of a paragraph. Once per screen. For emphasis inside a long text, bold.

**It is not Spotlight.** `Spotlight` surrounds an area of the interface and explains it with a note. `Highlight` goes inside a sentence.

**Visual.** `utility-brand-200` background, the same as normal text selection, and `fg-brand-primary` handles, each with a white circle with a border, like the squares of `Spotlight`: at the top at the start and at the bottom at the end. They grow with the font size. Over several lines there is only a handle at the start of the first and at the end of the last.

**Space.** The handles stick out of the line. If the text is very tight they touch the next line: leave a line height of 1.25 or more.

**Motion.** When `active` changes, the selection moves from the first letter to the last in 300 ms, one line after another, and goes back when it is turned off. It does not move on page load, and with reduced motion it changes at once. The space for the handles is always there, so the text does not shift.

**Accessibility.** It is a `<mark>`. The handles are not read or copied with the text. Not all screen readers announce a `<mark>`: if the emphasis changes the meaning of the sentence, say it in words.
