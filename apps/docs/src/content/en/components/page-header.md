---
description: "Header of an app page: breadcrumbs, title, description, actions and bottom line."
---

**Avatar and banner.** The styles of the Figma (`Page header`, `1239:122640`). `avatar` (an `Avatar`) goes next to the title; with `banner` (`true` draws the brand gradient, or pass an image), the avatar overlaps the edge of the banner and the breadcrumbs go to its right. `centered` centres everything. `back` adds a "Back" link that replaces the breadcrumbs when the header is narrow (less than 448 px of its own width). Title `display-sm-semibold` (30/38, Bricolage Grotesque); description `text-md-regular` in `text-tertiary`. The main action goes last, on the right.

**Details.** It works without JavaScript. It is a `<header>` with the title in an `<h1>`: one per page. If the header goes inside a page that already has its `<h1>` (a panel, a tab), `headingLevel` changes the tag without changing the look: `headingLevel={2}` renders an `<h2>`. The example on this page uses it. The breadcrumbs are a `Breadcrumbs`. The bottom line is there by default; `divider={false}` removes it.
