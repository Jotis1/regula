---
description: "Button for the action of the screen: rounded rectangle (`radius-lg`), Geist semibold, five hierarchies and five sizes."
astroNote: "Without a directive it renders without JavaScript: with `href` it navigates. If you need `onClick`, put it in a `.tsx` island with `client:load`."
captions:
  "Una sola `primary` por vista o por modal: es la acción que esperas que el usuario haga.": "Only one `primary` per view or modal: it is the action you expect the user to take."
  "No apiles dos primarios.": "Don't stack two primary buttons."
  "Si borrar es una opción más, usa `secondary` normal.": "If deleting is just one more option, use a plain `secondary`."
  "No todo lo negativo es un botón rojo.": "Not every negative action needs a red button."
---

**When.** Only one `primary` per view or modal: it is the action you expect the user to take. Use `secondary` for the rest, `tertiary` for minor actions (cancel in a toolbar, "see more"), and `link-color` / `link-gray` inside text or alerts. The standard is [CMP-001](/standards/components/#cmp-001).

**Destructive.** Not every negative action needs a red button. If deleting is just one more option, use a plain `secondary`. Use `destructive` with `primary` only when the destructive action _is_ the main one, such as the confirm button in a delete modal.

**What it already does.** The text has 2px of extra padding on each side and the button has 2px less, so that it looks centred next to an icon. Primary and secondary have `shadow-xs-skeuomorphic`; primary also has an inner border with a white gradient, 12%→0. Disabled = 50% opacity. Focus = `focus-ring-shadow` (a `focus-ring` ring with a 2px gap in `bg-primary`).

**Don't.** Don't stack two primary buttons. Don't change the shape: a button has to look like a button.

**Delete.** Red only if deleting is the main action ([CMP-004](/standards/components/#cmp-004)).

**Motion.** It shrinks by 3% when pressed and goes back when released; the action does not wait. Links, disabled buttons and loading ones do not move. If it is going to load, always pass `loading` (`loading={saving}`): the spinner makes room for itself when it appears and closes it when it leaves.

**Loading.** With `loading`, the button keeps the focus and gets `aria-disabled` instead of `disabled`. It cannot be pressed again, nor can the form be sent with Enter, until it finishes. In a test, check `aria-disabled` or `aria-busy`.
