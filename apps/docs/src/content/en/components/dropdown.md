---
description: "Menu of actions that opens from a button."
astroNote: "The `onSelect` of the items are functions and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Visual.** Panel `bg-primary_alt`, `radius-xl`, `shadow-lg`, at least 240px wide; items with a 16px icon and `radius-md`.

**Rule.** The destructive action goes last, after a separator, with `danger`.

**Links and disabled options.** An option with `href` is a real link, which can be opened in another tab; `onSelect` is called too. It is not used with `value`, because a link is not a choice. With `disabled`, the option is dimmed, the arrows skip it and it is announced as disabled.

**Long menus.** If it does not fit in height, the list scrolls inside, and the header, the search box and the footer stay in view.

**Keyboard.** Enter, space or ↓ open the menu on the first item and ↑ on the last one; the arrows move through it, typing jumps to the item that starts that way, Enter chooses and Escape closes. On closing, the focus returns to the button. With the mouse, the focus goes into the menu and each item is highlighted as you hover over it.

**Open from the start.** With `defaultOpen` the panel renders inline under the button (as on this page), without taking the focus or blocking the page; choosing an item or pressing the button closes it. When the user opens it, the panel floats over the page: it flips if it does not fit below and closes on a press outside.

**Extensions of the guide.** `onOpenChange(open)` is called on opening and closing (without it, a controlled `open` could not change) and `textValue` on an item gives the text for keyboard search when `label` is not text. A `trigger` of your own has to pass `ref` and props to the DOM, as `Button` does.

**Single choice (extension of the guide).** With `value` the menu is no longer for actions: it chooses one option out of several, like the theme picker of this website: `<Dropdown label="Theme" value={theme} onChange={setTheme} items={[{ label: "Light", value: "light" }, …]} />`. The chosen option has a check on the right in `fg-brand-primary` and is announced as a checked menu radio option (`menuitemradio` with `aria-checked`). Choosing another one calls it with its `value` and closes the menu. It only reads: if your code does not change `value`, the mark does not move. Every option needs its `value`.

**Search.** With `searchable`, a search box appears at the top of the menu (`labels.searchPlaceholder`). It gets the focus on opening and filters the options by their text (`textValue` if `label` is not text), without losing the focus: ↓ moves to the options, Enter chooses, and Escape empties the search or, if it is already empty, closes the menu. With no matches, `labels.noResults` ("No results") appears.

**Group title and footer.** `{ heading: "Teams" }` starts a group with its title (`text-xs` semibold in `brand-secondary`) up to the next separator or title; it cannot be chosen, and screen readers announce it as a group with its name. `footer` puts a text or a button at the end, set apart by a line (`border-secondary`).

**Integrations.** `variant="integrations"` renders any `icon` that is a node (logos from `@jotis-me/assets/logos`, such as `IntegrationClaudeLogoGray`) at 20px inside the space of 16, and the panel is at least 216px wide. The package does not import the logos: you pass them.

**Accounts.** The `account-*` variants take the list `accounts` [{`value`, `name`, `email`?, `avatar`?, `initials`?, `status`?}], with the chosen account marked with a radio (`account` / `defaultAccount`, `onAccountChange(value)`, `labels.accounts`). The list appears at the end after a separator, or wherever you put `{ accounts: true }` in `items`; `onAddAccount` adds the "Add account" row (`labels.addAccount`). `account-button` is the usual button; `account-avatar` is just the avatar (the menu gives its accessible name); `account-card-xs`, `-sm` and `-md` and `account-breadcrumb` (breadcrumbs, with the email in the rows) show the chosen account. The plan name or the account details go in `header`.

**Link trigger.** `triggerVariant="link"` renders the text with the chevron, without a box, for fields such as "Can edit"; with `value` it marks the chosen option.

**Name of the trigger (extension of the guide).** `triggerLabel` gives the button a longer name than its text, without changing the text: in each row of a table, `<Dropdown label="Actions" triggerLabel={`Actions for ${row.name}`} items={…} />` shows "Actions" and is announced as "Actions for Arthur Dent". The open menu is announced the same way, because it takes the name of its button. It is not used with `trigger`: that element brings its own name.

**Details.** Shortcuts are only shown: the component does not register them.
