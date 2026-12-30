---
description: "Bar above a table or list: quick view, search, filters button and active filters."
astroNote: "Its callbacks (`onSearchChange`, `onRemoveFilter`, `onClear`…) are functions and the quick view needs JavaScript: wrap it in a `.tsx` and use it with `client:load`."
---

**Types.** The eight in the Figma (`Filters bar`, `12232:376165`), templates over the same props. `simple` (search, `dates` and Filters), `tabs-search` (the default: views, search, `extra` and Filters), `tabs-date` (views, `dates` and Filters), `date` (`extra` with the date shortcuts and `dates`; search and Filters), `dropdowns` (`fields` with their labels and "Clear all"), `dropdowns-date` (also `dates`, "More filters" and the magnifying glass) and `advanced`, the condition builder (field, operator and value, with add and remove): without conditions it is the "inactive" one in the Figma and with them the "active" one. In a narrow bar (container queries), Filters becomes just an icon, the search takes the full width and the builder becomes a single "Filters (N)" button.

**Buttons.** "Filters", "Clear all" and the magnifying glass only appear if you pass their function: `onOpenFilters`, `onClear` and `onOpenSearch`. In `advanced`, if the bar is narrow and there is no `onOpenFilters`, the conditions are edited in the bar itself: field and operator at the top, and below them the value with its X.

**Search box.** In the types that have one, it appears with `search`, `searchValue` or `onSearchChange`.

**Searching from the app.** `searchValue` is the text of the search box: store it in `onSearchChange` and pass `""` to empty it. With it, a "Clear filters" button in the empty state clears the search too ([CMP-005](/standards/components/#cmp-005)). Without `searchValue`, the search box keeps its own text.

**When narrow.** The search box takes the full width of its row.

**Width.** It takes the width of its container. Inside a `flex`, if you wrap it in a `div`, give that `div` a width (`w-full` or `flex-1`): without it, it stays at 256 px.

**Rules.** Applied filters are always in view, as a `Tag` with its X, and there is a "Clear all". The Filters button shows how many are active. To filter, pass a `FilterMenu` in `extra`: it opens next to its button and the list stays in view. `onOpenFilters` is for when they do not fit in a menu, with `FilterPanel` in a `Slideout`.

**Accessibility.** Each field in `fields` is a group with its label, which is read before the control. With active filters, the button is announced as "Filters 2". Each X is called "Remove" followed by the filter.

**Texts.** `labels` changes "View", "Search", "Filters" and "Clear all"; the placeholder of the search box is `labels.searchPlaceholder` or, without it, the text of `search`.
