"use client";

import { ArrowDown, ArrowUp, DotsVertical } from "@untitledui/icons";
import { type ReactNode, useId, useState } from "react";
import { cx } from "../internal/cx.js";
import type { IconProp } from "../internal/icon.js";
import { initialsOf } from "../internal/initials.js";
import { OptionSelect } from "../internal/option-select.js";
import { useControllable } from "../internal/use-controllable.js";
import { Avatar, type AvatarProps } from "./Avatar.js";
import { AvatarGroup } from "./AvatarGroup.js";
import { Badge, type BadgeColor } from "./Badge.js";
import { Button } from "./Button.js";
import { Checkbox } from "./Checkbox.js";
import { FileAttachment } from "./FileAttachment.js";
import { HelpIcon } from "./HelpIcon.js";
import { ProgressBar } from "./ProgressBar.js";
import { Radio } from "./Radio.js";
import { Rating } from "./Rating.js";
import { useMessages } from "./RegulaMessages.js";
import { Toggle } from "./Toggle.js";

/** `text`: a text, or a title and a subtitle. */
export type TableCellText =
	| ReactNode
	| {
			/** The main text of the cell. */
			title: ReactNode;
			/** Text under the title. */
			subtitle?: ReactNode;
	  };
/** `avatar`: avatar, name and subtitle (email, username). */
export interface TableCellAvatar {
	/** The person's name. */
	name: ReactNode;
	/** Text under the name, such as an email. */
	subtitle?: ReactNode;
	/** Props of the avatar shown before the name. */
	avatar?: AvatarProps;
}
/** `file`: icon of the type (`FileIcon` from `@untitledui/file-icons`), name and size. */
export interface TableCellFile {
	/** The file name. */
	name: ReactNode;
	/** Size of the file, as text (`2.4 MB`). */
	size?: ReactNode;
	/** Icon of the file type. */
	icon?: ReactNode;
}
/** `payment`: logo of the card (`@jotis-me/assets/payments`), "Visa ending in 1234" and expiry date. */
export interface TableCellPayment {
	/** Logo of the payment method. */
	logo?: ReactNode;
	/** The payment method, such as `Visa ending in 4242`. */
	label: ReactNode;
	/** Text under the label, such as the expiry date. */
	detail?: ReactNode;
}
/** `badge`: one badge. */
export type TableCellBadge =
	| string
	| {
			/** The text of the badge. */
			label: ReactNode;
			/** Colour of the badge. */
			color?: BadgeColor;
			/** A dot before the text. */
			dot?: boolean;
			/** Icon before the text. */
			icon?: IconProp;
	  };
/** `badges`: several badges; with more than `max`, "+N". */
export interface TableCellBadges {
	/** The text of each badge. */
	labels: string[];
	/** Colour of the badges. */
	color?: BadgeColor;
	/** How many show before "+N". @default 3 */
	max?: number;
}
/** `trend`: the value and its change, in green with an up arrow or in red with a down arrow. */
export interface TableCellTrend {
	/** The current value. */
	value: ReactNode;
	/** How much it changed, as text (`12%`). */
	change: ReactNode;
	/** Whether it went `up` or `down`. */
	direction: "up" | "down";
}
/** `avatar-group`: a text ("10 users") and the group; with more than `max`, "+N". */
export interface TableCellAvatarGroup {
	/** Text shown before the avatars, such as "10 users". */
	label?: ReactNode;
	/** Props of each avatar in the group. */
	avatars: AvatarProps[];
	/** How many show before "+N". @default 5 */
	max?: number;
}
/** `select`: a native dropdown, with the coloured dot of the chosen option. */
export interface TableCellSelect {
	/** Selected option. With `onChange`, the app changes it; without it, the cell does. */
	value: string;
	/** The options to choose from, each with its value, its text and, optionally, a coloured dot. */
	options: { value: string; label: string; dot?: BadgeColor }[];
	/** Called with the value of the option that was chosen. */
	onChange?: (value: string) => void;
	/** Accessible name of the dropdown. */
	label: string;
}
/** `progress`: from 0 to 100, with the percentage on the right. */
export type TableCellProgress = number;
/** `rating`: from 0 to 5 stars. */
export type TableCellRating = number;
/** `actions`: text buttons ("Delete", "Edit"); the last one goes in the brand colour. */
export type TableCellActions = { label: string; onClick?: () => void }[];
/** `action-icons`: icon buttons with a name (copy, download, delete, edit). */
export type TableCellActionIcons = { icon: IconProp; label: string; onClick?: () => void }[];
/** `menu`: the button of three dots; with `node`, what you pass (a `Dropdown`). */
export type TableCellMenu = {
	/** Accessible name of the button. */
	label?: string;
	/** Called when the button is pressed. */
	onClick?: () => void;
	/** What to show in place of the button. */
	node?: ReactNode;
};

/** What `row[key]` has to be for each `type` of a column. A row may leave it out. */
export interface TableCellData {
	/** A text, or a title with a subtitle. */
	text?: TableCellText;
	/** A person: avatar, name and a text under it. */
	avatar?: TableCellAvatar;
	/** A file: icon, name and size. */
	file?: TableCellFile;
	/** A payment method: logo, name and detail. */
	payment?: TableCellPayment;
	/** One badge. */
	badge?: TableCellBadge;
	/** Several badges. */
	badges?: TableCellBadges;
	/** A value and how much it changed, up or down. */
	trend?: TableCellTrend;
	/** Several people, with a text. */
	"avatar-group"?: TableCellAvatarGroup;
	/** A list to choose from. */
	select?: TableCellSelect;
	/** A bar, from 0 to 100. */
	progress?: TableCellProgress;
	/** Stars, from 0 to 5. */
	rating?: TableCellRating;
	/** Text buttons. */
	actions?: TableCellActions;
	/** Icon buttons. */
	"action-icons"?: TableCellActionIcons;
	/** The button of three dots. */
	menu?: TableCellMenu;
}
/**
 * Cell types of the Figma file (`Table cell`, `1222:107305`). The value of the column (`row[key]`) takes the shape that
 * `TableCellData` says. The positive and the negative trend are one type with `direction`.
 */
export type TableCellType = keyof TableCellData;

/** A column: its title, and how its cells are painted, aligned and sorted. */
export interface TableColumn<R = Record<string, unknown>> {
	/** Which value of the row it shows: `row[key]`. */
	key: string;
	/** The title of the column. */
	label: ReactNode;
	/** Main column (the first one): `text-primary` medium. Only one. */
	primary?: boolean;
	/** Numbers go on the right. @default "left" */
	align?: "left" | "right";
	/** Paints the cell; by default, `row[key]` (or the template of `type`). */
	render?: (row: R) => ReactNode;
	/**
	 * A ready-made cell: `row[key]` takes the shape that `TableCellData` says for it. `render` wins over it.
	 * - `text`: a text, or a title with a text under it.
	 * - `avatar`: a person, with their avatar, name and a text under it.
	 * - `file`: a file, with its icon, name and size.
	 * - `payment`: a payment method, with its logo, name and detail.
	 * - `badge`: one badge, such as a status.
	 * - `badges`: several badges, and "+N" if there are too many.
	 * - `trend`: a value and its change, in green if it goes up and in red if it goes down.
	 * - `avatar-group`: several people, with overlapping avatars and a text.
	 * - `select`: a list to choose a value from, in the row itself.
	 * - `progress`: a bar from 0 to 100, with the percentage.
	 * - `rating`: stars, from 0 to 5.
	 * - `actions`: buttons with text, the last one in the brand colour.
	 * - `action-icons`: buttons with only an icon.
	 * - `menu`: a button of three dots, or what you pass in `node`. For many actions.
	 */
	type?: TableCellType;
	/** The header is a button that sorts by this column (`aria-sort`). */
	sortable?: boolean;
	/** Value to sort by. By default, what the cell reads. Without a value, the row goes last. */
	sortValue?: (row: R) => string | number | Date | null | undefined;
	/** Help next to the title of the column, in a `HelpIcon`. */
	help?: ReactNode;
	/**
	 * What the column does if the table is narrower than 576px: `hide` takes it away, and `below` puts its value under
	 * the one of the first column. Without it, the table scrolls. Both lose the button that sorts by that column.
	 */
	narrow?: "hide" | "below";
	/** Lets the text of the column break into lines; by default it stays on one. */
	wrap?: boolean;
}

export type TableSortDirection = "ascending" | "descending";
/** The column that is sorted, and which way. */
export interface TableSort {
	/** The `key` of the column that is sorted. */
	key: string;
	/** Whether the column is sorted in ascending or descending order. */
	direction: TableSortDirection;
}

/** The texts that the component brings, to replace or translate them. */
export interface TableLabels {
	/** Name of the header checkbox. */
	selectAll: string;
	/** Name of the checkbox of each row. `name` is what its first column reads, if it is text. */
	selectRow: (index: number, name?: string) => string;
	/** Name of the sort button. */
	sortBy: (column: string) => string;
	/** Accessible name of a rating cell: the value out of five. */
	rating: (value: number) => string;
	/** Accessible name of the row actions button. */
	menu: string;
	/** Read before a change that goes up. */
	rising: string;
	/** Read before a change that goes down. */
	falling: string;
}

export interface TableProps<R = Record<string, unknown>> {
	/** The columns, from left to right. */
	columns: TableColumn<R>[];
	/** Rows. If they have an `id`, it is used as the key. */
	rows: R[];
	/** Title of the card; it also names the table. */
	title?: ReactNode;
	/**
	 * Level of the heading of the title. It does not change how it looks.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Total next to the title, in a brand `Badge`. */
	count?: ReactNode;
	/** Text under the title. */
	description?: ReactNode;
	/** Accessible name of a table without `title`. */
	"aria-label"?: string;
	/** Actions of the header (search, export): in view, not hidden away. */
	actions?: ReactNode;
	/** What is shown without rows, such as an `EmptyState`. @default "Sin datos" */
	empty?: ReactNode;
	/** Footer, for example a `Pagination`. */
	footer?: ReactNode;
	/**
	 * Row height: `md` 72px - `sm` 56px.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/**
	 * Sort order (controlled). The table sorts the rows it gets by that column, and whoever uses it only keeps the
	 * order. With `Pagination`, sort them all yourself before you cut the page: otherwise, only the page in view is
	 * sorted.
	 */
	sort?: TableSort | null;
	/** Sort order at the start (uncontrolled). */
	defaultSort?: TableSort | null;
	/** Called with the column and the direction when a sortable header is pressed. */
	onSortChange?: (sort: TableSort) => void;
	/** First column to choose rows: checkbox (with the one in the header), radio (only one) or toggle. */
	selection?: "checkbox" | "radio" | "toggle";
	/** Chosen keys (controlled): the `id` of each row, or its index as text. */
	selectedKeys?: string[];
	/** Rows chosen at the start (uncontrolled). */
	defaultSelectedKeys?: string[];
	/** Gets the keys of all the chosen rows. */
	onSelectionChange?: (keys: string[]) => void;
	/** Alternate rows in `bg-secondary`. */
	striped?: boolean;
	/** Texts of the table, to translate. */
	labels?: Partial<TableLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

function Card({
	title,
	count,
	description,
	actions,
	titleId,
	label,
	headingLevel = 3,
	narrows,
	className,
	children,
	footer,
}: {
	headingLevel?: TableProps["headingLevel"];
	/** Some column changes when the table is narrow. */
	narrows?: boolean;
	title?: ReactNode;
	count?: ReactNode;
	description?: ReactNode;
	actions?: ReactNode;
	titleId?: string;
	label?: string;
	className?: string;
	children: ReactNode;
	footer?: ReactNode;
}) {
	const Heading = `h${headingLevel}` as "h3";
	return (
		<div
			className={cx(
				// The border goes over the content: the background of the header would cover it at the sides
				"relative overflow-hidden rounded-xl bg-primary font-body shadow-xs after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--border-secondary)] after:content-['']",
				narrows && "@container w-full",
				className,
			)}
		>
			{title ? (
				<div className="flex flex-wrap items-center gap-4 px-6 py-5">
					<div className="min-w-0 flex-1 basis-32 wrap-break-word">
						<Heading
							id={titleId}
							className="m-0 flex items-center gap-2 text-lg font-semibold text-primary text-balance"
						>
							{title}
							{count != null ? (
								<Badge color="brand" size="sm">
									{count}
								</Badge>
							) : null}
						</Heading>
						{description ? (
							<p className="mt-1 mb-0 text-sm text-tertiary text-pretty">{description}</p>
						) : null}
					</div>
					{actions ?? null}
				</div>
			) : null}
			{/* Focusable horizontal scroll: a wide table can be moved through with the keyboard too */}
			<div
				{...(titleId
					? { role: "region", "aria-labelledby": titleId }
					: label
						? { role: "region", "aria-label": label }
						: {})}
				// biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region; without focus it could not be scrolled with the keyboard
				tabIndex={0}
				className="overflow-x-auto focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none"
			>
				{children}
			</div>
			{footer ?? null}
		</div>
	);
}

/** The row of a table with no data, under its header. */
function EmptyRow({ span, children }: { span: number; children: ReactNode }) {
	return (
		<tr>
			<td colSpan={span} className="px-6 py-8 text-center text-sm whitespace-normal text-tertiary">
				{/* In view also when the table is wider than its card */}
				<span className="sticky inset-x-6 inline-block">{children}</span>
			</td>
		</tr>
	);
}

/* --- Cells --- */

function CellSelect({ cell }: { cell: TableCellSelect }) {
	const [value, setValue] = useState(cell.value);
	// New rows bring a new value: reset during render, without an effect
	const [given, setGiven] = useState(cell.value);
	if (given !== cell.value) {
		setGiven(cell.value);
		setValue(cell.value);
	}
	return (
		<div className="w-full max-w-60">
			{/* With `onChange` the app holds the value, as in any field: if it does not take the new one, the old one stays */}
			<OptionSelect
				variant="field"
				size="sm"
				aria-label={cell.label}
				value={cell.onChange ? cell.value : value}
				options={cell.options}
				onChange={(v) => {
					setValue(v);
					cell.onChange?.(v);
				}}
			/>
		</div>
	);
}

function renderCell(type: TableCellType, value: unknown, t: TableLabels, name: string): ReactNode {
	// The menu needs no value; the rest have nothing to draw without one
	if (type !== "menu" && missing(value)) return null;
	switch (type) {
		case "text": {
			if (value && typeof value === "object" && "title" in value) {
				const v = value as { title: ReactNode; subtitle?: ReactNode };
				return (
					<span className="flex flex-col">
						<span className="font-medium text-primary">{v.title}</span>
						{v.subtitle ? <span className="text-tertiary">{v.subtitle}</span> : null}
					</span>
				);
			}
			return value as ReactNode;
		}
		case "avatar": {
			const v = value as TableCellAvatar;
			return (
				<span className="flex items-center gap-3">
					<Avatar
						size="md"
						{...(v.avatar ?? { initials: typeof v.name === "string" ? initialsOf(v.name) : "?" })}
					/>
					<span className="flex min-w-0 flex-col">
						<span className="font-medium whitespace-nowrap text-primary">{v.name}</span>
						{v.subtitle ? (
							<span className="whitespace-nowrap text-tertiary">{v.subtitle}</span>
						) : null}
					</span>
				</span>
			);
		}
		case "file": {
			const v = value as TableCellFile;
			return (
				<FileAttachment
					name={v.name}
					detail={v.size}
					icon={v.icon}
					className="inline-flex align-middle"
				/>
			);
		}
		case "payment": {
			const v = value as TableCellPayment;
			return (
				<span className="flex items-center gap-3">
					{v.logo ? (
						<span className="flex flex-none [&_svg]:h-8 [&_svg]:w-auto">{v.logo}</span>
					) : null}
					<span className="flex min-w-0 flex-col">
						<span className="font-medium whitespace-nowrap text-primary">{v.label}</span>
						{v.detail ? (
							<span className="whitespace-nowrap text-tertiary">{v.detail}</span>
						) : null}
					</span>
				</span>
			);
		}
		case "badge": {
			const v =
				typeof value === "string" ? { label: value } : (value as Exclude<TableCellBadge, string>);
			return (
				<Badge size="sm" color={v.color ?? "gray"} dot={v.dot} icon={v.icon}>
					{v.label}
				</Badge>
			);
		}
		case "badges": {
			const v = value as TableCellBadges;
			const max = v.max ?? 3;
			const rest = v.labels.length - max;
			return (
				<span className="flex gap-1">
					{v.labels.slice(0, max).map((l) => (
						<Badge key={l} size="sm" color={v.color ?? "brand"}>
							{l}
						</Badge>
					))}
					{rest > 0 ? (
						<Badge size="sm" color="gray">
							+{rest}
						</Badge>
					) : null}
				</span>
			);
		}
		case "trend": {
			const v = value as TableCellTrend;
			const up = v.direction === "up";
			return (
				<span className="flex items-center gap-2 whitespace-nowrap">
					<span className="text-primary">{v.value}</span>
					<Badge
						size="sm"
						color={up ? "success" : "error"}
						icon={up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
					>
						<span className="sr-only">{up ? t.rising : t.falling} </span>
						{v.change}
					</Badge>
				</span>
			);
		}
		case "avatar-group": {
			const v = value as TableCellAvatarGroup;
			return (
				<span className="flex items-center gap-3 whitespace-nowrap">
					{v.label ? <span>{v.label}</span> : null}
					<AvatarGroup size="xs" items={v.avatars} max={v.max ?? 5} />
				</span>
			);
		}
		case "select":
			return <CellSelect cell={value as TableCellSelect} />;
		case "progress": {
			const v = Math.round(Number(value));
			return <ProgressBar value={v} valuePosition="right" aria-label={name} className="min-w-40" />;
		}
		case "rating": {
			const v = Number(value);
			return <Rating size="sm" value={v} label={t.rating(v)} className="align-middle" />;
		}
		case "actions": {
			const v = value as TableCellActions;
			return (
				<span className="flex items-center gap-3 whitespace-nowrap">
					{v.map((a, i) => (
						<Button
							key={a.label}
							hierarchy={i === v.length - 1 ? "link-color" : "link-gray"}
							size="sm"
							onClick={a.onClick}
						>
							{a.label}
						</Button>
					))}
				</span>
			);
		}
		case "action-icons": {
			const v = value as TableCellActionIcons;
			return (
				<span className="flex items-center gap-0.5">
					{v.map((a) => (
						<Button
							key={a.label}
							hierarchy="tertiary"
							size="xs"
							iconOnly={a.icon}
							label={a.label}
							onClick={a.onClick}
						/>
					))}
				</span>
			);
		}
		case "menu": {
			const v = (value ?? {}) as TableCellMenu;
			return (
				v.node ?? (
					<Button
						hierarchy="tertiary"
						size="xs"
						iconOnly={DotsVertical}
						label={v.label ?? t.menu}
						onClick={v.onClick}
					/>
				)
			);
		}
		default:
			return value as ReactNode;
	}
}

const missing = (value: unknown) =>
	value === null || value === undefined || value === "" || Number.isNaN(value);

/** What is read in a cell: what its column is sorted by. */
function readable(type: TableCellType | undefined, value: unknown): unknown {
	if (missing(value) || typeof value !== "object") return value;
	switch (type) {
		case "avatar":
		case "file":
			return (value as TableCellAvatar).name;
		case "payment":
		case "badge":
			return (value as TableCellPayment).label;
		case "badges":
			return (value as TableCellBadges).labels.join(" ");
		case "trend":
			return (value as TableCellTrend).value;
		case "avatar-group":
			return (value as TableCellAvatarGroup).avatars.length;
		case "select": {
			const v = value as TableCellSelect;
			return v.options.find((o) => o.value === v.value)?.label;
		}
		case "text":
			return "title" in (value as object) ? (value as { title: ReactNode }).title : value;
		default:
			return value;
	}
}

const sortable = (value: unknown) => (value instanceof Date ? value.getTime() : value);

const compare = (a: unknown, b: unknown, text: Intl.Collator) =>
	typeof a === "number" && typeof b === "number" ? a - b : text.compare(String(a), String(b));

/**
 * Data table in a card with header, columns and optional footer. Minimal: nothing that is not data.
 * If it does not fit in width, it scrolls inside the card (with the keyboard too).
 */
export function Table<R = Record<string, unknown>>({
	columns,
	rows,
	title,
	count,
	description,
	actions,
	empty,
	footer,
	headingLevel,
	size = "md",
	sort: sortProp,
	defaultSort = null,
	onSortChange,
	selection,
	selectedKeys,
	defaultSelectedKeys = [],
	onSelectionChange,
	striped,
	labels,
	className,
	"aria-label": label,
}: TableProps<R>) {
	const m = useMessages();
	const id = useId();
	const titleId = title ? `${id}-title` : undefined;
	const t = { ...m.table, ...labels };
	const [sort, setSort] = useControllable<TableSort | null>(sortProp, defaultSort);
	const [selected, setSelected] = useControllable<string[]>(
		selectedKeys,
		defaultSelectedKeys,
		onSelectionChange,
	);
	const keyOf = (row: R, i: number) => String((row as { id?: unknown }).id ?? i);
	const keyed = rows.map((row, i) => ({ row, key: keyOf(row, i) }));
	const sortCol = sort ? columns.find((c) => c.key === sort.key) : undefined;
	const by = (row: R) =>
		sortable(
			sortCol?.sortValue
				? sortCol.sortValue(row)
				: readable(sortCol?.type, (row as Record<string, unknown>)[sortCol?.key ?? ""]),
		);
	// One for the whole table: `localeCompare` makes another in every comparison
	const text = new Intl.Collator(m.locale, { numeric: true, sensitivity: "base" });
	const shown =
		sort && sortCol
			? keyed
					.map((item) => ({ ...item, value: by(item.row) }))
					.sort((a, b) => {
						// The rows with nothing to compare go last both ways
						const gone = Number(missing(a.value)) - Number(missing(b.value));
						if (gone || missing(a.value)) return gone;
						return compare(a.value, b.value, text) * (sort.direction === "ascending" ? 1 : -1);
					})
			: keyed;
	const toggleSort = (key: string) => {
		const next: TableSort = {
			key,
			direction: sort?.key === key && sort.direction === "ascending" ? "descending" : "ascending",
		};
		setSort(next);
		onSortChange?.(next);
	};
	const allKeys = shown.map((r) => r.key);
	const chosen = new Set(selected);
	const allOn = allKeys.length > 0 && allKeys.every((k) => chosen.has(k));
	const someOn = !allOn && allKeys.some((k) => chosen.has(k));
	const pad = size === "sm" ? "h-14 py-3" : "h-18 py-4";
	const groupName = `${id}-seleccion`;
	const narrows = columns.some((c) => c.narrow);
	// On a phone the padding of the cells would take half of the width
	const side = narrows ? "px-6 @max-xl:px-2 @max-xl:first:pl-4 @max-xl:last:pr-4" : "px-6";
	const below = columns.filter((c) => c.narrow === "below");
	const labelOf = (c: TableColumn<R>) => (typeof c.label === "string" ? c.label : c.key);
	const cell = (c: TableColumn<R>, row: R) => {
		const raw = (row as Record<string, unknown>)[c.key];
		if (c.render) return c.render(row);
		return c.type ? renderCell(c.type, raw, t, labelOf(c)) : (raw as ReactNode);
	};
	const nameOf = (row: R) => {
		const [first] = columns;
		const text = first && readable(first.type, (row as Record<string, unknown>)[first.key]);
		return typeof text === "string" && text ? text : undefined;
	};

	// Only one can take all the width that is left; several share it by what they hold
	const wrapped = columns.filter((c) => c.wrap).length;
	return (
		<Card
			title={title}
			count={count}
			description={description}
			actions={actions}
			titleId={titleId}
			label={label}
			headingLevel={headingLevel}
			narrows={narrows}
			className={className}
			footer={footer}
		>
			{/* `relative`: the hidden texts (`sr-only`, in absolute position) are measured against the table, inside the region that scrolls; without it they are measured outside and widen the page on mobile */}
			<table
				aria-labelledby={titleId}
				aria-label={titleId ? undefined : label}
				className="relative w-full border-collapse"
			>
				<thead>
					<tr>
						{selection ? (
							<th
								scope="col"
								className="relative h-11 w-12 border-y border-secondary bg-secondary py-3 pr-0 pl-6 text-left"
							>
								{selection === "checkbox" ? (
									<Checkbox
										aria-label={t.selectAll}
										checked={allOn}
										indeterminate={someOn}
										disabled={!rows.length}
										onChange={() =>
											setSelected(
												allOn
													? selected.filter((k) => !allKeys.includes(k))
													: [...new Set([...selected, ...allKeys])],
											)
										}
									/>
								) : (
									<span className="sr-only">{t.selectAll}</span>
								)}
							</th>
						) : null}
						{columns.map((c) => {
							const sorted = sort?.key === c.key ? sort.direction : undefined;
							return (
								<th
									key={c.key}
									scope="col"
									aria-sort={c.sortable ? (sorted ?? "none") : undefined}
									className={cx(
										"h-11 border-y border-secondary bg-secondary py-3 text-xs font-semibold whitespace-nowrap text-quaternary",
										side,
										c.narrow && "@max-xl:hidden",
										c.align === "right" ? "text-right" : "text-left",
									)}
								>
									<span
										className={cx(
											"inline-flex items-center gap-1",
											c.align === "right" && "flex-row-reverse",
										)}
									>
										{c.sortable ? (
											<button
												type="button"
												onClick={() => toggleSort(c.key)}
												className="-mx-1 -my-1 inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-sm border-0 bg-transparent px-1 font-body text-xs font-semibold text-quaternary hover:text-tertiary focus-visible:shadow-focus-ring focus-visible:outline-none"
											>
												{c.label}
												<span
													className={cx(
														"inline-flex",
														sorted
															? "text-fg-secondary"
															: "text-fg-quaternary opacity-60",
													)}
												>
													{sorted === "descending" ? (
														<ArrowDown size={12} />
													) : (
														<ArrowUp size={12} />
													)}
												</span>
											</button>
										) : (
											c.label
										)}
										{c.help ? <HelpIcon title={c.help} placement="top" /> : null}
									</span>
								</th>
							);
						})}
					</tr>
				</thead>
				<tbody>
					{rows.length ? null : (
						<EmptyRow span={columns.length + (selection ? 1 : 0)}>
							{empty ?? m.table.empty}
						</EmptyRow>
					)}
					{shown.map(({ row, key }, i) => {
						const on = chosen.has(key);
						return (
							<tr
								key={key}
								className={cx(
									"hover:bg-primary_hover [&:last-child>td]:border-b-0",
									striped && i % 2 === 1 && "bg-secondary",
									on && "bg-primary_hover",
								)}
							>
								{/* `relative` on the cell: the native checkboxes are hidden in absolute position and, without it, they get out of the region that scrolls and widen the page */}
								{selection ? (
									<td
										className={cx(
											"relative w-12 border-b border-secondary py-0 pr-0 pl-6 [&>*]:align-middle",
											pad,
										)}
									>
										{selection === "checkbox" ? (
											<Checkbox
												aria-label={t.selectRow(i, nameOf(row))}
												checked={on}
												onChange={() =>
													setSelected(
														on
															? selected.filter((k) => k !== key)
															: [...selected, key],
													)
												}
											/>
										) : selection === "radio" ? (
											<Radio
												name={groupName}
												aria-label={t.selectRow(i, nameOf(row))}
												checked={on}
												onChange={() => setSelected([key])}
											/>
										) : (
											<Toggle
												label={
													<span className="sr-only">
														{t.selectRow(i, nameOf(row))}
													</span>
												}
												checked={on}
												onChange={(v) =>
													setSelected(
														v
															? [...selected, key]
															: selected.filter((k) => k !== key),
													)
												}
											/>
										)}
									</td>
								) : null}
								{columns.map((c, k) => {
									return (
										<td
											key={c.key}
											className={cx(
												"border-b border-secondary text-sm",
												c.wrap
													? cx(
															"min-w-24 wrap-break-word @xl:min-w-48",
															wrapped === 1 && "w-full",
														)
													: "whitespace-nowrap",
												side,
												c.narrow && "@max-xl:hidden",
												pad,
												c.primary ? "font-medium text-primary" : "text-tertiary",
												c.align === "right" &&
													"text-right tabular-nums [&>.flex]:justify-end",
											)}
										>
											{cell(c, row)}
											{k === 0
												? below.map((b) => (
														<div
															key={b.key}
															className="mt-0.5 hidden font-normal text-tertiary @max-xl:block"
														>
															<span className="sr-only">{labelOf(b)}: </span>
															{cell(b, row)}
														</div>
													))
												: null}
										</td>
									);
								})}
							</tr>
						);
					})}
				</tbody>
			</table>
		</Card>
	);
}
