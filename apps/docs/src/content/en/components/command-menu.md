---
description: "Command menu (⌘K) to jump between the apps of the suite and run actions by typing."
astroNote: "`onClose` and the `onSelect` callbacks are functions, and opening it needs state: wrap it in a `.tsx` with the shortcut and use it with `client:load`."
---

**Behaviour.** It filters as you type: it shows what contains all the words, in any order, in its label, its description or its `keywords`. ↑ ↓ to move, ↵ to run, Esc to close. 640px panel with `radius-xl` and `shadow-xl`, 160px from the top edge. On a short screen, or with the phone's keyboard open, it goes up to 16px and the list scrolls inside. The active option follows the mouse only when the mouse moves.

**Rules.** Same content in every app of the suite: apps first, then actions of the current app. Global shortcut ⌘K / Ctrl K. It does not replace the visible navigation: it is a shortcut.

**The shortcut belongs to the app.** The component opens and closes with `open` and `onClose`; the app registers the ⌘K / Ctrl K shortcut. `shortcut` is the text shown next to the search field: "⌘K" if you do not change it, "Ctrl K" on Windows, and with an empty text nothing appears. In the button that opens it, the shortcut goes in a `Kbd`, not in brackets: `<Button iconLeading={SearchLg}>Search <Kbd>Ctrl K</Kbd></Button>`.

**Accessibility.** Over the whole page it is a modal dialog: the focus does not leave it, Escape or a click outside close it, and the focus goes back to whatever opened it. The search field is a `combobox` that marks the active option with `aria-activedescendant`; the first result is active from the start, so Enter runs it without moving. While the focus is in the search field, the active option has, as well as the `bg-primary_hover` background, the focus ring (`focus-ring-shadow`): the real focus is still in the search field, and the ring shows which option Enter will run. With no results, it announces "No results".

**Previews.** `contained` renders it inside its container (with relative position) without trapping the focus, and `autoFocus={false}` does not move the focus to the search field. That is how it is on this page. `labels` changes its texts.

**Initial text.** `defaultQuery` is the text the search field opens with: the results are already filtered and `onQueryChange` is called with it just once on opening, so that an external source can show its own. When it is closed and opened again, the search field starts from it again.

**Results from another source (extension of the guide).** `onQueryChange` reports each change in the search field and `filter={false}` shows the groups as they are, without filtering them: that way the app can request the results from an index, as the search of this website does (Ctrl+K) with Pagefind. The label of each option does not wrap onto two lines: if it does not fit, the description is cut.

**Motion.** It enters and leaves in 160 ms, with the focus in the search field from the very first moment: you can type without waiting. The results change without animation. To see it leave, keep it mounted and change `open`.
