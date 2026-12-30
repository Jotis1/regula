---
description: "Verification code of 4 or 6 digits, one box per digit, with paste and autofill."
astroNote: "Moving from box to box, pasting and autofill need JavaScript: use it in an island with `client:load`. `onComplete` is a function, so wrap it in a `.tsx`."
---

**When to use it.** One-time codes that arrive by email or SMS, and short PINs. For passwords, `Input` with `type="password"`.

**Moving the focus.** `ref` reaches the first box: `ref.current.focus()` takes you to the first field with an error.

**Behaviour.** Typing a digit moves to the next box; Backspace deletes the digit and, in an empty box, deletes the previous one and goes back to it; the arrows move between boxes. Pasting the whole code, or having the system fill it in from the SMS (`autocomplete="one-time-code"` on the first box), fills them all at once. Only digits are accepted. When you delete one, the others stay in their box. With `required`, an incomplete code stops the form from being sent.

**Width.** It is fluid: with room, each box is as big as its `size` says; if the row does not fit (a card, a 360px phone), the boxes shrink, still square, and the digit with them. A code of 6 digits fits in 280px. They never grow beyond their size.

**Look.** Digits in `font-display` medium (`display-lg`; `display-xl` in `lg`) and in `text-brand-tertiary_alt`, with the sample `0` in `text-placeholder`. A box at rest has a `border-primary` border; with a digit or the focus, 2px in `border-brand` (with no outer ring). With 6 digits, a decorative hyphen in `utility-neutral-300` separates the two groups of three.

**Accessibility.** The boxes are in a group named by the label, and each one is announced as "Digit n of N". The visible label takes you to the first box. The error is linked to the group and marks each box with `aria-invalid`.

**Rules.** Say in the hint where the code was sent. Verify in `onComplete`, with no send button, and if it fails, empty the code and explain in `error` what to do: the focus goes back to the first box by itself.
