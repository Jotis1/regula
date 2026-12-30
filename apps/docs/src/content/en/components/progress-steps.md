---
description: "Steps of a process with their state (complete, current, pending), in five types, two sizes and two orientations."
astroNote: "With `onChange` it needs a function: wrap it in a `.tsx` and use it as a `client:load` island. Without it, it is rendered on the server."
---

**When to use it.** A process of several steps in a fixed order: a sign-up, a setup wizard, a payment. For continuous progress of a single value, `ProgressBar` or `ProgressCircle`; to switch between panels, `Tabs`.

**Types.** `icons-centered`: markers joined by a 2px line, with title and supporting text centred below (`text-xs` in `sm`, `text-sm` in `md`). `icons-text`: marker on the left and text on the right, always in a column, with the vertical line between markers (`text-sm` in `sm`, `text-md` in `md`). `text-line`: a 4px line above the text of each step, in the brand colour up to the current one and in `bg-quaternary` after it. `minimal`: only the markers, with "Step 3 of 4" on the left. `minimal-connected`: only the markers, joined by short lines; "Step 3 of 4" is there for screen readers.

**Markers.** `check`: the complete one is a `bg-brand-solid` circle with a white check, the current one has a brand ring, a gap and a brand disc with a light dot, and the pending one is a `border-primary` ring with a grey dot. `number`: the pending and current ones show their number in a circle with a border; the complete one, a green circle (`bg-success-solid`) with a check, and the lines become dotted. `featured`: the `icon` of each step in a square of the modern `FeaturedIcon` (40px in `sm`, 48 in `md`), dimmed if it is pending, and the line up to the current one in `fg-secondary`. The markers are 24px in `sm` and 32 in `md`.

**Orientation.** In vertical, each step has its marker on the left and its text on the right, and the line that joins them is vertical. The Figma uses the vertical version of each type on phones; here you choose it (`orientation`), and the screen is not measured. The minimal types do not change with it.

**Narrow spaces.** In horizontal, with less than 96px per step, `icons-centered` and `text-line` show only the text of the current step, at full width. The others are still there for screen readers.

**Text colour.** The title is in `text-secondary` and the supporting text in `text-tertiary`; those of the current step, in `text-brand-secondary` and `text-brand-tertiary`. With `number` or `featured` markers, the pending ones are dimmed to `text-quaternary`.

**Motion.** Going forward, the line fills up and then the marker of the step changes. Going back, it empties. A jump goes step by step and always takes 300 ms, however many steps there are. With reduced motion it changes instantly.

**Accessibility.** It is an ordered list (`<ol>`). Each step starts with its state in text only for screen readers ("complete: ", "current: ", "pending: ") and the current one has `aria-current="step"`. The markers and the lines are decorative. In the minimal types, which do not show the titles, these are there for screen readers next to the state.

**Navigable.** With `onChange`, each step (marker and title) is a `<button type="button">` inside its `<li>`, with the focus ring of the system, and calls `onChange` with its index. Its accessible name is the title of the step; the supporting text goes below, outside the button, and is its description (`aria-describedby`), so that what is seen inside the button matches its name (WCAG 2.5.3); the state ("complete: ", "current: ", "pending: ") is still in text for screen readers and the current one keeps `aria-current="step"`. It works in the five types and in both orientations; in `minimal` and `minimal-connected` the buttons are the markers themselves. The component does not keep the current step: `current` is still yours, and `onChange` is the place to change it. Make it navigable when people can go back to an earlier step or jump between them (a setup wizard). The pending steps can be pressed too: if your sign-up must not let people skip them, do not pass `onChange` or ignore the indexes you do not want to accept.

**Step content.** With `children`, a function that receives the index of the current step, the content is rendered in an `aria-live="polite"` region so that screen readers announce it when the step changes. In vertical it goes inside the `<li>` of the current one, under its text; in horizontal (and in the minimal types), in a block under the list, and then `className` goes on a wrapper that holds both. With all the steps complete (`current` equal to the length of `steps`), in horizontal it receives that length and in vertical nothing is rendered, because there is no current step. The two props are independent: `children` without `onChange` leaves the steps as text.
