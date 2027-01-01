---
description: "The generic card: a box with background, border, radius and padding, and an optional header."
---

**When not to.** If space is enough to separate two groups ([`LAY-007`](/standards/layout/#lay-007)), you do not need the box. Inside a card, space or a line is better than another card. And if everything on the screen is in cards, none of them separates anything.

**When.** For a whole thing that sits next to others like it: a task on a board, a block in a panel. If the card takes you somewhere, [`LinkCard`](/components/link-card/). If it is a figure, a plan, a person or an article, it already has its own: [`MetricCard`](/components/metric-card/), [`PricingCard`](/components/pricing-card/), [`TeamMemberCard`](/components/team-member-card/) or [`BlogPostCard`](/components/blog-post-card/).

**Visual.** `bg-primary` background and `border-secondary` border, with no shadow: it is on the page, not above it. In `md`, 24px of padding and `radius-2xl`. In `sm`, 16px and `radius-xl`, for cards in a row or a column.

**With a header.** Pass a [`CardHeader`](/components/card-header/) in `header`: it has no padding around it, so its line reaches from side to side. The content keeps its own.

**Moving from one column to another.** Regula does not come with a board: you build it from cards and lists. It needs two ways of moving ([ACC-002](/standards/accessibility/#acc-002)). With a mouse, the browser's drag and drop: `draggable` on the card, and `onDragOver` and `onDrop` on the column. With a finger and with the keyboard that does not work: put a "Move" [`Dropdown`](/components/dropdown/) on each card, with the columns as options.

```tsx
<Card
	as="li"
	size="sm"
	id={`card-${task.id}`}
	tabIndex={-1}
	draggable
	onDragStart={(event) => event.dataTransfer.setData("text/plain", task.id)}
	className="flex flex-col gap-3"
>
	<a href={task.href} draggable={false}>{task.title}</a>
	<Dropdown
		triggerVariant="link"
		label="Move"
		triggerLabel={`Move ${task.title}`}
		items={columns.map((column) => ({ value: column.id, label: column.label }))}
		value={task.column}
		onChange={(column) => move(task.id, column)}
	/>
</Card>
```

After moving it, take the focus to the card, which is now in another column: that is what `tabIndex={-1}` is for. If the column only shows the first few, show the one that arrives too. Say where it has ended up in an `sr-only` text with `role="status"`: "Check the home page: now in Done". If it fails, put it back in its place and say so in a notice. For a list with levels, [`TreeView`](/components/tree-view/) already has both ways.

**Accessibility.** It is just a box: it cannot be pressed and does not take the focus. What can be pressed goes inside, with its own button or link. With `as="li"` it is a list item, and with `as="article"` or `as="section"`, a part of the page, which needs a title.

**Details.** It works without JavaScript. Native attributes, such as `id`, `draggable` or `tabIndex`, go to the root, and so does `className`: without a header, you can use it to lay out the content (`flex flex-col gap-3`). A word wider than the card is split.
