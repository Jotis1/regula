---
description: "Data table in a card with a header, columns, an optional footer, the cell types from the Figma file, sorting, selection and striped rows."
---

**Cell types.** The ones in the Figma file (`Table cell`, `1222:107305`): with `type`, the value of the column takes a set shape and the table paints the template. `text` (text, or title and subtitle), `avatar`, `file` (icon from `FileIcon`, in `@untitledui/file-icons`), `payment` (logo from `@jotis-me/assets/payments`), `badge`, `badges` (with "+N"), `trend` (value and change in green or red, with an arrow), `avatar-group`, `select` (the `Select` list, with the dot of the option), `progress`, `rating` (stars, with "4.5 out of 5" for screen readers), `actions` (text buttons), `action-icons` (icon buttons with a name) and `menu` (three dots, or the node you pass). `render` still wins over `type`.

**Sorting, help and selection.** A `sortable` column has a button in the header and `aria-sort` (`none`, `ascending`, `descending`); the table sorts the rows and tells you with `onSortChange`. The arrow points up from lowest to highest. `help` puts a `HelpIcon` next to the title. `selection` adds a first column: a checkbox, with one in the header (it checks all the visible rows and is left half checked if only some are), a radio (a single row) or a switch. `striped` tints alternate rows.

**Sorting and pages.** The table only sorts the rows it gets. With `Pagination`, keep the order with `sort` and `onSortChange`, sort all the rows and cut the page afterwards. `compare` is yours: it compares two rows by that column, with numbers as numbers and text with `localeCompare`. On searching, filtering or sorting, go back to the first page.

```tsx
const [sort, setSort] = useState<TableSort>({ key: "date", direction: "descending" });

const sorted = expenses
	.filter(matches)
	.toSorted((a, b) => compare(a, b, sort.key) * (sort.direction === "ascending" ? 1 : -1));
const rows = sorted.slice((page - 1) * SIZE, page * SIZE);

<Table columns={columns} rows={rows} sort={sort} onSortChange={setSort} />
```

**What it sorts by.** What you read in each cell: text by Spanish rules, numbers as numbers and dates by date. In cells with `type`, the name in `avatar`, the label in `badge`, the figure in `trend` and so on for each one. Rows with no data always go last. Pass `sortValue(row)` if the value already comes written out ("€1,234", "28 Dec") or is a React element: it returns the number, the date (`Date`) or the text to sort by.

**Missing data.** A cell with no data stays empty. A date (`Date`) cannot be painted as it is: write it with `render`.

**Rules of the file.** Minimal: nothing that is not data ([CMP-002](/standards/components/#cmp-002)). One main column, the first, in `text-primary` medium; the rest in `text-tertiary`. Rows are separated with a `border-secondary` line. The column header is in `bg-secondary`, `text-xs-semibold`, `text-quaternary`. Actions (search, export, select) must be visible without looking for them. Numbers on the right.

**On a phone.** Say for each column what happens when the table is narrower than 576 px: `narrow="hide"` removes it and `narrow="below"` puts its value under that of the first one. Keep in view the first column, the one that matters most and the actions. A column that is hidden or moves below loses its sort button there. Without `narrow`, the table scrolls. `wrap` lets a long text break onto several lines.

```tsx
const columns = [
	{ key: "concept", label: "Item", primary: true, wrap: true },
	{ key: "category", label: "Category", narrow: "hide" },
	{ key: "date", label: "Date", narrow: "below" },
	{ key: "amount", label: "Amount", align: "right" },
	{ key: "actions", label: "Actions", type: "action-icons", align: "right" },
];
```

**Choosing rows.** Their actions appear above the table, with how many are chosen. On changing page or filter, the selection is cleared: nobody should act on something they can no longer see ([CPS-013](/standards/composition/#cps-013)).

**Many columns.** If they do not fit (eight columns in 1280px with a sidebar), join two pieces of data in one `text` cell with title and subtitle instead of giving each its own column: the name with the email, the amount with the date, the item with the reference. The table gets narrower and nothing is lost. The column that matters most, such as the status, goes before the ones that can be joined. For example, the `member` column with `type: "text"` and, in each row, `member: { title: "Arthur Dent", subtitle: "ana@club.es" }`; the `fee` one, `{ title: "45,00 €", subtitle: "1 oct. 2026" }`.

**Title and checkboxes.** The title is an `h3`: change it with `headingLevel` so that it follows the one on the page. Each checkbox is named after the first column of its row ("Select Rent").

**Details.** It works without JavaScript (a Server Component in Next, no directive in Astro). The table is named by its title (`aria-labelledby`); without a title, name it with `aria-label`. If it is wider than its card, it scrolls sideways inside a box that takes the focus, so the keyboard can move through it too. Each row uses `row.id` as its key, or its position if it has none.
