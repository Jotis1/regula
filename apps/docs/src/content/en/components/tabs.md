---
description: "Tabs to switch between sibling views inside a page."
astroNote: "`onChange` and `children` are functions and cannot cross from Astro to an island: wrap `Tabs` in a `.tsx` and use it with `client:load`."
---

**Which one.** `underline` for the sections of a page (it is the default); `button-border` as a segmented control inside a card; `button-brand` when the navigation is the main thing; `button-minimal` is a segmented control with no border, with the current tab on `bg-primary` and `shadow-sm`; `line` puts a 2px line in `fg-brand-primary` on the left of the current tab, and only makes sense in vertical (in horizontal it is painted as `underline`, and `underline` in vertical, as `line`).

**Vertical.** With `orientation="vertical"` the tabs are stacked (`aria-orientation="vertical"`, ↑ and ↓ change tab) and, with `children`, the panel sits on the right. Below `lg` (1024px) the list is hidden and the package's `Select` takes its place with the same options (the counter becomes supporting text), linked to the same state: choosing one changes the panel and calls `onChange`. Both versions are in the HTML and the CSS picks one, so nothing jumps on load; the one hidden with `display: none` does not count for screen readers.

**If they do not fit.** In horizontal, the tabs scroll inside their own box, with no visible scrollbar, and the chosen one is always in view.

**Keyboard.** Only the active tab is in the Tab order; the arrows, Home and End change tab. In `underline`, the active tab with keyboard focus has the underline and the focus ring as well (in the guide, the underline covered it).

**Panel (extension of the guide).** With `children` (a function that gets the active `id`), the component paints the content in a `tabpanel` linked to its tab, and in Astro without a directive the HTML already includes the active panel. Without `children`, `Tabs` is only the list and you paint the content; in that case the tabs have no `aria-controls`, because it would point to a panel that does not exist.

**Links (extension of the guide).** If all the elements of `items` have an `href`, `Tabs` is not a `tablist`: it paints a `<nav>` (with `aria-label`) with a list of links, without `role="tab"`, and with the same look in every `variant` and in vertical (in vertical `line`, the 2px line on the left of the current one). The current one (`value` or `defaultValue`, or the first if both are missing) has `aria-current="page"`, or `"location"` if its `href` starts with `#`. Use it for the "On this page" index and for tabs that change the URL. `children` and `onChange` are not used: there is no panel or selection, and the navigation is yours, with your router or the anchor.

**Keyboard for links.** No arrows: each link is a Tab stop, like any link. In vertical, below `lg`, the list does not turn into a `Select`: a list of links stays a list.

**Avoid.** Mixing elements with and without `href`: there is a warning in the console in development and it is painted as a `tablist`, where each `href` has no effect.

**Details.** The default size is `sm` (36px); `md` is 44px high.

**Motion.** The mark of the current tab slides from the previous one in 200 ms. If you choose another halfway, it changes course from where it is.
