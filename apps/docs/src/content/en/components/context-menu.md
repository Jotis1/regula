---
description: "Menu that opens over an area with the right mouse button or the keyboard, with shortcuts, icons, checked options and submenus."
astroNote: "Opening the menu needs JavaScript: use it in an island with `client:load`. The options carry functions and the area is a React node, so it goes in a `.tsx`."
---

**When to use it.** Secondary actions on something the user is already on: a row, a card, a file, a canvas. Never as the only way to an action: there is no right click on a phone, so every action also has to be in view (a `Dropdown` with "More options" is the usual companion).

**Opening.** A right click opens it at the pointer and cancels the browser's own menu; with the keyboard, Shift+F10 or the menu key open it below the focused element of the area (or at its corner). If it does not fit by the edge of the window, it flips; if it is taller than the window, it scrolls inside.

**Groups with a choice.** Two groups can use the same values (`yes` and `no`, for example): choosing in one only notifies that group.

**Visual.** The panel and the options are those of `Dropdown`: a `bg-primary_alt` panel with `radius-xl`, `shadow-lg` and a `border-secondary_alt` border; 14px medium options with a 16px icon in `fg-quaternary`, the shortcut on the right, and `bg-primary_hover` with the mouse or the keyboard. Submenus have a chevron on the right, and the option that opens them stays highlighted. In a group with `selection="multiple"`, checked options have a 16px check in `fg-brand-primary` on the left; with `selection="single"`, the chosen one has an 8px dot in `fg-success-primary`. Unchecked options keep the same space free, so that the labels line up.

**Keyboard.** When it opens, the focus goes to the first option; the arrows move through the options, → opens a submenu and ← closes it, Enter chooses and closes, and Escape closes and returns the focus to the area. Choosing in a group that allows several options does not close the menu.

**Accessibility.** It is a `role="menu"` with a name; the options of a group are `menuitemcheckbox` (several) or `menuitemradio` (one) with `aria-checked`, so the mark is announced, and each group has its name. Options with a submenu have `aria-haspopup`.

**Details.** The area is a `div` that takes the focus from code (it is not in the Tab order). With `defaultOpen` the menu renders inline, without taking the focus or blocking the page, as it does here.
