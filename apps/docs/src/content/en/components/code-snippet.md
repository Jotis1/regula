---
description: "Code block with line numbers, simple highlighting, tabs and a copy button."
astroNote: "Without a directive you see the code; the tabs and the copy button need `client:load`."
---

**Variants.** `horizontal` is the card with the column of numbers on the left. `vertical` is a grey card (`bg-secondary_alt`, `radius-3xl`) that frames the code in another, white one with a large shadow; with `tabs`, these move to a text header with the copy button (just one, which copies the active tab). With `maxHeight`, code that does not fit is cut off with a gradient and "Show more" expands it (`aria-expanded`); "Show less" collapses it. With `onExpand`, the expand button appears next to the copy one: what it expands into (a modal, a page) is up to you.

**Visual.** `radius-xl` card with a `border-secondary` border; numbers in a `bg-secondary` column and `text-quaternary`; code in Geist Mono 14/20 (`code-sm`). Highlighting with the colours of the file: comments in `utility-green-600`, keywords in `utility-pink-600`, names and properties in `utility-blue-600`, the rest in `text-primary`. In dark, the utility scales are inverted on their own.

**Languages.** `language` decides the colours, on the block or on each tab: `tsx`, `ts`, `jsx`, `js`, `astro`, `bash` (`sh`), `json`, `css`, `html` (`xml`, `svg`), `python`, `rust`, `go`, `sql` and `yaml`. One that is not in the list has no colours. Without `language` it uses a mix of JavaScript, bash and Python.

**Title.** `title` goes above the code: the name of the file, for example. With several tabs it does not show, because each one has its own. Tabs that do not fit scroll sideways.

**Highlighted lines (extension of the guide).** With `highlight={[4, 5]}`, those lines get a `bg-brand-primary_alt` background and a 2px line in `fg-brand-primary` on the left; in dark, the tokens change on their own. Each marked line is an element of its own and, for screen readers, the first in each block of consecutive lines has a hidden text ("highlighted line"), so `[4, 5]` is announced once. With `tabs`, each tab can have its own `highlight`, which wins over the one of the block; numbers that are not a line of the code are ignored. It only marks whole lines: it does not highlight parts of a line.

**Changes.** With `diff`, lines that start with `+` are shown as added and those that start with `-`, as removed: it is the format of git and of `Terminal`. The sign goes in its own column and a screen reader says "added" or "removed" once for each block of consecutive lines. The numbers are those of the final code, and copying gives that code, with no signs or removed lines. With `diff`, `highlight` does not apply. The lines arrive already marked: the component does not compare two texts.

**No colours.** With `plain`, all the code is in `text-primary`, in every tab: for what is not code, such as recovery keys, which in colour seem to have a meaning they do not have. The numbers, the highlighted lines and the copy button work the same.

**Limits.** The highlighting is simple on purpose: it recognises comments, strings, keywords and names, without parsing the code. If an app needs more languages or more detail, plug in a real highlighter and keep these colours.

**Accessibility.** The arrows move through the tabs. The block takes the focus, so a long line can be scrolled with the keyboard. "Copied" is also announced to screen readers.

**Difference from the preview in the guide.** In the preview, the code is in the browser's monospace because its `<code>` does not inherit the font of the block. Here we follow the card: Geist Mono 14/20.

**Contrast of the comments.** The card asks for `utility-green-600`, but in light it gives 3.2:1 on white, below the minimum of 4.5:1. The comments are one step darker, in `utility-green-700` (4.95:1 in light, 14:1 in dark).
