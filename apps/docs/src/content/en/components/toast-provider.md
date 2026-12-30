---
description: "The app's queue of notices: each Notification launched with useToast, stacked at the bottom right."
astroNote: "It needs JavaScript: wrap the interactive part of the page in an island with `client:load`, and launch the notices from components in that same island."
---

**The hook.** `useToast()` returns `show(props)`, which takes the props of `Notification`, adds the notice and returns its id, `update(id, props)`, which changes only what it gets in a notice that is on screen, and `dismiss(id)`, which removes it.

**When.** To report the result of something the user did: "Saved", "Couldn't send it", "Export ready". For something the user has to read before going on, an `Alert` on the page. To say that something has been copied, `CopyTooltip`.

**How to use it.** A single `ToastProvider`, at the root of the app (in Next, in the layout, inside a client component). From any component inside it: `const { show } = useToast()` and `show({ title: "Saved", color: "success" })`. Each notice is a `Notification`: it closes by itself after 6 s, or after 10 s if it has `actions`, the time stops while the mouse is over it or the focus is inside, and its close button removes it from the queue and also calls its `onClose`.

**Undo.** Put the button in `actions` and remove the notice with `dismiss(id)` when it is pressed. "Undo" goes away with the notice, so it cannot be the only way to get something important back ([CMP-007](/standards/components/#cmp-007)). If the notice must not be missed, `autoClose: false`.

**With progress.** Launch the notice with `progress`, move it on with `update(id, { progress: 60 })` and finish with `update(id, { title: "Uploaded", progress: 100 })`. Until it reaches 100 it does not close by itself, and each change starts its time again. If the person has already closed it, `update` does nothing.

**Visual.** A fixed region at the bottom right, 16px from the edges, with the notices stacked 12px apart and the newest at the bottom. On narrow screens it takes the full width less 16px on each side. It holds five at most: when the sixth arrives, the oldest goes. If they do not fit in the window, the stack scrolls, with the newest in view.

**Accessibility.** The region is a `section` with a name ("Notices"), which screen readers offer as a landmark. Each notice is a `Notification`, which announces itself without moving the focus. The region does not get in the way of clicks: the page below still responds. When a notice is closed with the keyboard, the focus moves to the next one or goes back to where it was.

**Over a modal.** Notices appear above `Modal` and `Slideout`, and closing them does not close the layer. If they are going to cover its buttons, they move up until they sit just above them. The Tab key does not leave the modal, so with the keyboard you reach them once it is closed.

**Details.** `useToast` outside the provider throws an error that says so. With two nested providers, each has its region and `useToast` uses the nearest: there is no need, one is enough.

**Motion.** A notice folds in and out, and the others settle into place in 260 ms. One that is on its way out no longer counts towards the maximum of five.
