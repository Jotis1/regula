---
description: "Makes every Regula link use the one from your app's framework, to change page without reloading."
astroNote: "Astro does not need it: it has no link component and Regula already renders `<a>`."
---

**When.** When your app has a router with its own link, such as React Router or TanStack Router. In Next.js use `RegulaNext`, from `@jotis-me/react/next`, which is this same thing ready to use. Astro does not need it.

**How to use it.** Once, at the root of the app. `link` receives your link component, with the props of an `<a>`: if the one in your router calls the address `to`, pass `href` there.

**Menus.** The options of `Dropdown`, `ContextMenu` and `CommandMenu` are not normal links: they navigate with `navigate`, the function of your router. Without it, they reload the page.

**What is still an `<a>`.** `SkipLink`, which jumps within the same page; downloads; the links that someone writes in a `Message`, and a disabled link.

**Another tab.** Links passed as data accept `target="_blank"`. A screen reader says that they open in another tab: do not write it in the text.
