---
description: "Key or keyboard shortcut: the one of a menu option or the hint in a search field."
---

**When.** `menu` goes to the right of a menu option or a command to give its shortcut ("⌘P"). `field` goes inside a search field or button and says which key opens it ("Ctrl K").

**Visual.** Both have 12px (`text-xs`) medium text in `text-quaternary`, `radius-sm` and a 1px `border-secondary` border. `menu` is in Geist, without a background and with 4px on each side. `field` is 22px high, has a `bg-secondary` background, is in Geist Mono and leaves 6px on each side.

**Accessibility.** It is a `<kbd>`: a screen reader reads it as the text of the key. If the shortcut is the only way to reach an action, there also has to be a visible button or link.

**Details.** It is only shown: the app registers the real shortcut. Dropdown and CommandMenu use it inside with `menu` for the shortcuts of their options.
