---
description: "Header of an app or of a public website: brand, sections, large menus, actions and account, in five types and with its mobile menu."
astroNote: "The mobile menu, the panels and `revealOnScrollUp` need JavaScript: use it in an island with `client:load`. If the header is only HTML, call `revealOnScrollUp(header)`, which the package exports, in a `<script>` of the page. The brand, the actions and the account are React nodes, so it goes in a `.tsx`."
---

**When to use it.** The top header of an app, of a website with several sections or of a public website with large menus. For the side navigation of a dense app, `SidebarNav`; both together also work.

**Types.** `simple`: a 64px row with the brand, the sections, the actions and the account. `dual-tier`: a second 64px row with the subsections of the current section and, on the right, the search box. `tabs`: a second 44px row with the subsections as tabs, the current one underlined in `fg-brand-primary_alt`. `centered`: the brand on the left, the sections in the middle and the actions on the right, with the second row centred. `underline`: a 64px row like `simple`, but the sections are in `text-tertiary` at `text-sm`, with the current one in `text-primary` and a 2px underline in `fg-brand-primary_alt`, without subsections: the header of a documentation site.

**Visual.** `bg-primary` background with a `border-secondary` line at the bottom, content at 1280px at most with 32px on each side. The links are `text-md` semibold in `text-secondary`, with `bg-primary_hover` on hover and for the current section; the subsections, `text-sm`. The tabs in `tabs` are in `text-quaternary` and the current one in `text-brand-secondary`.

**Panels.** An item with `panel` is a button that opens a large menu, under it or, with `menu="full-width"`, across the full width of the header. The panel has `columns` (equal widths), `header`, `aside` (a separate column in `bg-secondary_alt`, on the left with `asideLeft`) and `footer`; `width` gives the width of the dropdown: `sm` 336 px, `md` 640, `lg` 768 and `xl` 800. To fill it there are `NavMenu.Section` (a column with a title), `NavMenu.Item` (an icon on its own or in a box, title, description and badge; or just the title, as a short link) and `NavMenu.Card` (image, title, text and actions).

**The Figma menus.** Each type of `Dropdown header navigation` (`1288:26576`) and `Full-width header navigation` (`1287:2392`) comes from what the panel holds. The "Floating …" ones are the same with `floating`.
- `simple` and `simple-with-footer`: one column, and `footer` in the second.
- `featured-card`: one column, `aside` with a `NavMenu.Card` and `width: "md"`.
- `simple-2-col` and `simple-2-col-with-footer`: two columns and `width: "md"`.
- `featured-posts`: one column, `aside` with posts and `width: "lg"`.
- `2-col-with-links-and-footer`: two columns, one of short links, `footer` and `width: "xl"`.
- `4-col-with-footer` and `4-col-slim-with-footer`: full width, four columns and `footer`; in the second, with items that have no description.
- `2-col-with-sidebar`, `3-col-with-sidebar` and `2-col-with-links`: full width, two or three columns and `aside`.
- `blog-posts-with-footer` and `blog-posts-with-sidebar`: full width, columns of `NavMenu.Card`; the first with `footer` and the second with `aside` and `asideLeft`.

**Floating.** With `floating`, the header goes in a box with a border, a shadow and a radius of 18, away from the edges of the page. It works with any type.

**Full width.** With `fullWidth`, the two desktop rows take the full width with the usual 32px of padding, instead of being centred at 1280px; the mobile menu does not change. Use it when the brand has to line up with a side navigation.

**Actions on mobile.** Below 1024px the mobile row only has the brand and the menu button, so `actions` disappears. With `mobileActions`, the actions are rendered there too, between the brand and the menu button (or whatever `mobileBar` gives): for what must not get lost on mobile, such as the theme button. They are in the HTML twice (the CSS shows one), so don't give them a fixed `id`, and leave only icon buttons in `actions` if the width is tight. With `mobileActions="menu"` they go at the foot of the menu, at full width: for buttons with text, such as "Sign in" and "Get started".

**On scrolling up.** With `revealOnScrollUp`, the header goes away as you scroll down the page and comes back when you scroll up about 8 px, so that you don't have to go all the way to the top. Use it on long pages, only on the header of the page and with no container of its own that scrolls inside. It stays in view while the keyboard is on it or it has a menu open, and it hides on jumping to a section so as not to cover the title. The header of this website has it: scroll down, then up a little.

**What sticks to the top.** While the header is in view, `--header-nav-height` holds its height, and when it is hidden the variable does not exist. Add it to the `top` of whatever sticks, such as a side menu or a table of contents: `top-[var(--header-nav-height,0px)]`.

**Desktop and mobile.** Both versions are in the HTML and the CSS chooses by the width of the header itself, with a 1024px container query: at full screen it is the `lg` of the page and, inside a narrower box, the header already renders as mobile. Below 1024px there is a 56px bar with the brand and a menu button. With nothing to show in the menu, there is no button.

**The mobile menu.** It is the same as that of `SidebarNav`: it covers the screen below the bar, and the brand and the button, which turns into an X, do not move. The search box goes at the top, then the sections and, at the bottom, `mobile.footerItems` and the account (or whatever `mobile.footer` gives). A row with an arrow unfolds wherever you tap it; without an arrow, it navigates. It allows three levels. A `panel` looks like one more section: its items are rows like the others, with the small icon and no description. After them come the card and the footer. The first title does not appear if it repeats the name of the row. If no subsection goes to the page of its section, the first row is "Go to" and its name. On opening, only what leads to the current page is unfolded, and it is in view.

**With a side navigation.** On mobile there is a single menu, the one in the header. Put in the `children` of each section what its `SidebarNav` has, and don't use `responsive` on the side one: hide it below `lg`. If a section has a side navigation but is not in the header, such as the account settings, pass it in `mobile.section` only on its own pages: it appears below the others, set apart and open.

**Many sections.** On desktop, those that do not fit scroll inside their row, with no visible scrollbar. The brand, the actions and the account do not move.

**Second row.** In `dual-tier`, `tabs` and `centered`, the subsections of the current section go in a second `<nav>` with its own name ("Subsections"). In `tabs` they look like tabs, but they are links with `aria-current="page"` and not a `tablist`: they navigate, they do not change a panel. If the current section has no subsections, there is no second row.

**Accessibility.** It is the header of the page (`banner`); the main navigation and the second row are `<nav>` with a name and the current page has `aria-current="page"`. An item with `panel` is a button that opens a dialog: the focus goes into it, and Escape closes it and returns the focus to the button. The mobile menu is a dialog that traps the focus; it closes with the X, with Escape or on choosing a link.

**Motion.** The mobile menu unfolds from the bar in 260 ms and folds back in 160. With `revealOnScrollUp`, the header comes in and goes out in 200 ms without moving the content; with reduced motion, at once.
