---
description: "Side navigation of the apps of the suite: five types (simple, dual tier, slim and two with sections), submenus, featured cards, account card and responsive design."
astroNote: "The items are links and render without a directive, and with `disclosure=\"native\"` so do the submenus (they are `<details>`), but the submenus with `script`, the second panel, the account card and `responsive` need `client:load`. For `onOpenSearch`, `onLogout`, `account` and `featured` with functions, wrap it in a `.tsx` with `client:load`."
---

**Types.** Those of the Figma (`Sidebar navigation`, `1158:90768`):
- `simple`: one 296 px column. An item with `children` unfolds under it.
- `dual-tier`: the usual column plus a second 256 px panel with the submenu of the chosen item. It starts with the one of the current page or the one with `defaultOpen`; pressing it again closes the panel.
- `slim`: 68 px, only icons, each with its name in a tooltip; the submenu shows in the second panel, with the name of the item as its title. The brand is `mark`; the user details are reduced to the avatar and `account` is the `account-avatar` `Dropdown`. It has no search field or featured card; with `onOpenSearch`, a magnifying glass.
- `sections-dividers`: a rounded card with the groups of `sections` separated by lines.
- `sections-subheadings`: the same, with the title of each group in capitals; with `search`, the search is a magnifying glass next to the brand that reveals the field below.

**When to use each mode.** `disclosure` decides how an item with `children` unfolds in `simple`, `sections-dividers` and `sections-subheadings`:
- `script` (the default): a button with `aria-expanded` and `aria-controls`, with the state in React. Use it if the navigation is a React island that is hydrated anyway, or if you want to control the state from outside.
- `native`: a `<details>` with its `<summary>` (icon, text, `badge` and chevron). It is rendered in full on the server and opens and closes without JavaScript, so it works for the sidebar of a static page (Astro without `client:load`). The one with `defaultOpen` or with the active item inside starts open. The look is the same; the chevron turns in 100 ms when it opens, with no transition if the user asks for less motion, and the content is not animated.
- In `dual-tier` and `slim` the prop is ignored: the item chooses what the second panel shows and that needs state, so they behave as with `script`.

**Search and filter.** The search field of `search` is a normal `Input` and filters nothing on its own: `onSearchChange` receives what is typed and the app decides which `items` to pass. In `native` mode, filtering is up to whoever uses the component: their script decides which items are shown and opens the `<details>` that have matches (`details.open = true`).

**The search of the app.** If the app has a `CommandMenu`, pass `onOpenSearch`: the search is a button that looks like a field and opens it, and `searchShortcut` ("Ctrl K") is shown on its right. It wins over `search`: there is one search, not two. In `slim` it is a magnifying glass, and in the mobile menu, the menu closes before calling it. The shortcut is only shown: the app registers it.

**Current page.** A group opens when the current page moves inside it, and none closes on its own. In `dual-tier` and `slim`, the second panel changes to the one of the current page.

**Longer than the screen.** Give its container a height (`h-dvh`, for example). The list scrolls inside, and the brand and the account stay in view.

**Featured cards.** `featured` receives a node. `SidebarCards` has three templates: `Progress` (a bar or `variant="circle"`), `Upgrade` (icon, label, text and main button) and `Notice` (image or icon, text, a free slot and buttons). `Notice` is used to make the other eight in the Figma (image, cookies, referrals, support, event, message, projects, free trial and QR); the preview shows them all. `onClose` adds the X; `outline` turns it into a white card with an edge.

**Account.** `account` renders a `Dropdown` with `variant="account-card-md"`: the card with the chosen account, the menu and the list to switch account. Without it, `user` renders the plain user details (the `Simple` of the Figma), with the sign out button only if you pass `onLogout`.

**Responsive design.** With `responsive`, below `lg` it renders a 56 px bar with the brand and a menu button. The menu is the same one as in `HeaderNav`: it covers the screen under the bar, traps the focus and closes with the X, with Escape or when a link is chosen. To close it from a button of your own, use `menuOpen` and `onMenuOpenChange`. The five types look the same there, as a list that unfolds. `defaultMenuOpen` leaves it open in its place, for previews. Without `responsive`, the width is the usual fixed one. If the page already has a `HeaderNav`, do not use `responsive`: put these items in the `children` of its section.

**Visual.** Items `text-md-semibold` in `text-secondary`, 20 px icon in `fg-quaternary` (24 px in `slim`, where it goes alone). The Figma uses 24 px in all of them: here `ICN-002` decides; active, `bg-secondary_hover`. `bg-primary` background and `border-secondary` line on the right; the types with sections and `slim` go in a card with an edge and `rounded-2xl`.

**Accessibility.** It is a `<nav>` named "Main"; the `current` item has `aria-current="page"`. An item without `href` is rendered as text, not as a link to `#`. An item with `children` is a button with `aria-expanded` and `aria-controls`: Enter or Space open and close it, and when closed its submenu is not in the accessibility tree. With `disclosure="native"` the item is the `<summary>` of a `<details>`, without `aria-expanded` or `aria-controls`: the browser announces its state on its own, and Enter or Space open and close it just the same. In `slim` the name of each icon is hidden text and also shows in the tooltip on focus. Each group of `sections` is a list named by its title.

**Differences from the Figma.** The ones that remain:
- The menu of the account card opens below or above it (`Dropdown` decides), not to its right.
- The panel of `slim` does not have the user details with the email: in the Figma they are in the panel, here in the avatar of the column.
- The shortcuts (`shortcut` and `searchShortcut`) are only shown, they register nothing.
- The image of the featured card with an image is a slot (`media`): the Figma shows a video.

**Extensions of the guide.** `onLogout` is called when the sign out button in the user details is pressed (in the guide it did nothing) and `labels` changes "Main", "Search", "Sign out", "Open menu" and "Close menu".

**Motion.** The submenus unfold and fold in 260 ms, with `script` and with `native`. One that is already open on load does not move.
