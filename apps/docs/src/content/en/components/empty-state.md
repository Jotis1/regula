---
description: "What is seen when a list, table or search has no content: what is going on and what to do."
captions:
  "Di por qué está vacío y ofrece la siguiente acción.": "Say why it is empty and offer the next action."
  'Nada de "¡Ups!".': 'No "Oops!".'
---

**Visual.** A modern grey `FeaturedIcon`, title `text-md-semibold` (`text-lg` in `md`, `text-xl` in `lg`), description `text-sm-regular` in `text-tertiary`, 352px wide at most.

**Headers.** The illustration, the file and the folders are drawings from the Figma in the greys of the theme, so they follow dark mode; the glass circle of the illustration holds its icon (magnifying glass, cloud or warning). The ones for users and integrations render the `items` you pass, fading out towards the sides, with `icon` in the centre: in your app they can be photos (`Avatar` with `src`) or logos from `@jotis-me/assets/logos`. They are all decorative (`aria-hidden`).

**Text.** Say why it is empty and offer the next action. No "Oops!".

**Examples from the guide.** "No results" with "No transaction matches 'León'. Try another term or clear some filters.", and the actions "Clear search" (secondary) and "New transaction" (primary).

**Details.** Without `icon`, the magnifying glass (`search-lg`). The title is an `<h3>`; when it is the whole page, as in a 404 error, `headingLevel={1}` makes it the `<h1>` without changing how it looks.

**Standard.** An empty state says why it is empty and what to do now ([CMP-005](/standards/components/#cmp-005)).
