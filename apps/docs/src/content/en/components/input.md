---
description: "One-line text field with a label, a hint and an error, in three heights."
astroNote: "Without a directive it works as a native field inside a `<form>`, also with `prefix` and the dropdowns. The password button and `onChange` need an island: put it in a `.tsx` with `client:load`."
captions:
  "Etiqueta siempre visible (el borde del campo es suave, la etiqueta es lo que lo identifica).": "Always show the label (the border of the field is soft, so the label is what identifies it)."
  "El placeholder es un ejemplo, nunca la etiqueta.": "The placeholder is an example, never the label."
---

**Moving the focus.** `ref` reaches the text field: use `ref.current.focus()` to go to the first field with an error.

**Text in front and dropdowns.** `prefix` puts a fixed text in front of the value (`https://`), in `text-tertiary` and set apart by a `border-primary` border; it is not part of the value. `leadingSelect` and `trailingSelect` add a native dropdown in front (dialling code) or behind (currency), with no divider: `{ options, value, defaultValue, onChange, label, name }`. Its value is separate from the text, and `label` is required, because it is the accessible name of the dropdown.

**Payment card.** With `type="card"` the field is numeric (`inputmode="numeric"`, `autocomplete="cc-number"`), keeps only the digits (up to 19) and puts them in groups of four; `onChange` receives the value already grouped. In front it shows the logo of the network detected from the first digits (Visa, Mastercard, Amex, Discover, Diners, JCB, UnionPay and Maestro) in a 34×24 box: the logos arrive in `cardLogos` as nodes (those from `@jotis-me/assets/payments`) because the package does not import them; without the one for the network, none is rendered. Amex is also in groups of four, not 4-6-5.

**Button behind.** `trailingButton={{ label, icon?, onClick? }}` puts a button right against the field, on its right, with a shared border (`border-primary`) and the 2px `border-brand` focus inside its box. Tab reaches it after the field.

**Date and time.** To ask for a date, with or without a time, use [`DatePicker`](/components/date-picker/): with `type="date"` or `type="datetime-local"`, the order of the date and the panel are the browser's and cannot be changed. `type="datetime-local"` is the native field (you type it part by part, and the keyboard and the picker of each browser work), with the 20px calendar in front: the `labels.picker` button ("Choose date") opens the native picker. The native indicator is hidden so that it does not appear twice.

**File.** `type="file"` renders the name of the file (or "No file chosen", `labels.noFile`) and the "Choose file" button (`labels.chooseFile`) attached on the right. The native field is hidden but can take the focus: with the keyboard, it opens with Space or Enter; the button is for the mouse and is not in the Tab order. With `multiple`, the names are separated by commas.

**Password.** With `type="password"` a button with an eye appears behind the field, to show or hide what was typed ("Show password" / "Hide password": its name says what it will do). Change the texts with `labels={{ showPassword, hidePassword }}` and remove it with `revealable={false}`. When it is pressed, the text is not lost and the focus stays on the button. What was typed is in Geist Mono and, when hidden, the dots are spaced out.

**A key to copy.** A key or a token that already exists goes with `type="password"`, `readOnly` and a `trailingButton` that copies its value with `useCopy`. With `revealable={false}` there is no eye, for a screen that might be seen on a live stream. Don't type the dots by hand or blur the text ([CMP-017](/standards/components/#cmp-017)).

**States.** Rest: `border-primary` border + `shadow-xs`. Focus: 2px `border-brand` border. Error: `border-error_subtle` border, `border-error` on focus, an alert icon and a message in `text-error-primary`. Disabled: 50% opacity.

**Rules.** Always show the label (the border of the field is soft, so the label is what identifies it). The placeholder is an example, never the label. The value is written at 16px in `md`/`lg`, and on touch screens also in `sm`, so that iOS does not zoom in (`ACC-009`). The dropdowns are for short lists, like `Select`; to choose several things, `MultiSelect`. For an email address, [`Autocomplete`](/components/autocomplete/) is better: it completes the domain and asks if it looks misspelt.

**Focus.** On focus the border becomes 2px `border-brand`, as the card says; it is the same with the mouse and with the keyboard, without an outer ring (the Figma only draws the border). The error is linked to the field with `aria-invalid` and `aria-describedby`.
