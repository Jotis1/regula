"use client";

import { ArrowDown, ArrowUp, DotsVertical, File04 } from "@untitledui/icons";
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
import { HelpIcon } from "./HelpIcon.js";
import { ProgressBar } from "./ProgressBar.js";
import { Radio } from "./Radio.js";
import { useMessages } from "./RegulaMessages.js";
import { Toggle } from "./Toggle.js";

/** `text`: un texto o título y subtítulo. */
export type TableCellText =
	| ReactNode
	| {
			/** The main text of the cell. */
			title: ReactNode;
			/** Text under the title. */
			subtitle?: ReactNode;
	  };
/** `avatar`: avatar, nombre y subtítulo (correo, usuario). */
export interface TableCellAvatar {
	/** The person's name. */
	name: ReactNode;
	/** Text under the name, such as an email. */
	subtitle?: ReactNode;
	/** Props of the avatar shown before the name. */
	avatar?: AvatarProps;
}
/** `file`: icono del tipo (`FileIcon` de `@untitledui/file-icons`), nombre y tamaño. */
export interface TableCellFile {
	/** The file name. */
	name: ReactNode;
	/** Size of the file, as text (`2.4 MB`). */
	size?: ReactNode;
	/** Icon of the file type. */
	icon?: ReactNode;
}
/** `payment`: logo de la tarjeta (`@jotis-me/assets/payments`), «Visa terminada en 1234» y caducidad. */
export interface TableCellPayment {
	/** Logo of the payment method. */
	logo?: ReactNode;
	/** The payment method, such as `Visa ending in 4242`. */
	label: ReactNode;
	/** Text under the label, such as the expiry date. */
	detail?: ReactNode;
}
/** `badge`: una insignia. */
export type TableCellBadge =
	| string
	| {
			/** The text of the badge. */
			label: ReactNode;
			/** Color of the badge. */
			color?: BadgeColor;
			/** A dot before the text. */
			dot?: boolean;
			/** Icon before the text. */
			icon?: IconProp;
	  };
/** `badges`: varias insignias; con más de `max`, «+N». */
export interface TableCellBadges {
	/** The text of each badge. */
	labels: string[];
	/** Color of the badges. */
	color?: BadgeColor;
	/** How many show before «+N». @default 3 */
	max?: number;
}
/** `trend`: el valor y su cambio, en verde con flecha arriba o en rojo con flecha abajo. */
export interface TableCellTrend {
	/** The current value. */
	value: ReactNode;
	/** How much it changed, as text (`12%`). */
	change: ReactNode;
	/** Whether it went `up` or `down`. */
	direction: "up" | "down";
}
/** `avatar-group`: un texto («10 usuarios») y el grupo; con más de `max`, «+N». */
export interface TableCellAvatarGroup {
	/** Text shown after the avatars, such as `+3`. */
	label?: ReactNode;
	/** Props of each avatar in the group. */
	avatars: AvatarProps[];
	/** How many show before «+N». @default 5 */
	max?: number;
}
/** `select`: un desplegable nativo, con el punto de color de la opción elegida. */
export interface TableCellSelect {
	/** Selected option. With `onChange` it is the app who changes it; without it, the cell does. */
	value: string;
	/** The options to choose from, each with its value, its text and, optionally, a colored dot. */
	options: { value: string; label: string; dot?: BadgeColor }[];
	/** Called with the value of the option that was chosen. */
	onChange?: (value: string) => void;
	/** Nombre accesible del desplegable. */
	label: string;
}
/** `progress`: de 0 a 100, con el porcentaje a la derecha. */
export type TableCellProgress = number;
/** `rating`: de 0 a 5 estrellas. */
export type TableCellRating = number;
/** `actions`: botones de texto («Borrar», «Editar»); el último va en el color de marca. */
export type TableCellActions = { label: string; onClick?: () => void }[];
/** `action-icons`: botones de icono con nombre (copiar, descargar, borrar, editar). */
export type TableCellActionIcons = { icon: IconProp; label: string; onClick?: () => void }[];
/** `menu`: el botón de tres puntos; con `node`, lo que pases (un `Dropdown`). */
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
 * Tipos de celda del Figma (`Table cell`, `1222:107305`). El valor de la columna (`row[key]`) toma la forma que dice
 * `TableCellData`. La tendencia positiva y la negativa son un tipo con `direction`.
 */
export type TableCellType = keyof TableCellData;

/** A column: its title, and how its cells are painted, aligned and sorted. */
export interface TableColumn<R = Record<string, unknown>> {
	/** Which value of the row it shows: `row[key]`. */
	key: string;
	/** The title of the column. */
	label: ReactNode;
	/** Columna principal (la primera): `text-primary` medium. Solo una. */
	primary?: boolean;
	/** Los números, a la derecha. @default "left" */
	align?: "left" | "right";
	/** Pinta la celda; por defecto, `row[key]` (o la plantilla de `type`). */
	render?: (row: R) => ReactNode;
	/** Plantilla de celda del Figma: el valor de `row[key]` toma la forma del tipo. */
	type?: TableCellType;
	/** La cabecera es un botón que ordena por esta columna (`aria-sort`). */
	sortable?: boolean;
	/** Valor por el que se ordena. Por defecto, lo que se lee en la celda. Sin valor, la fila va al final. */
	sortValue?: (row: R) => string | number | Date | null | undefined;
	/** Ayuda junto al título de la columna, en un `HelpIcon`. */
	help?: ReactNode;
	/**
	 * Qué hace la columna si la tabla mide menos de 576px: `hide` la quita, y `below` pone su valor bajo el de la primera.
	 * Sin ella, la tabla se desplaza. En las dos se pierde el botón de ordenar por esa columna.
	 */
	narrow?: "hide" | "below";
	/** Deja partir en líneas el texto de la columna, que por defecto va en una. */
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
	/** Nombre de la casilla de cabecera. */
	selectAll: string;
	/** Nombre de la casilla de cada fila. `name` es lo que se lee en su primera columna, si es texto. */
	selectRow: (index: number, name?: string) => string;
	/** Nombre del botón de ordenar. */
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
	/** Filas. Si tienen `id`, se usa como clave. */
	rows: R[];
	/** Título de la tarjeta; también da nombre a la tabla. */
	title?: ReactNode;
	/**
	 * Level of the heading of the title. It does not change how it looks.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Total junto al título, en un `Badge` de marca. */
	count?: ReactNode;
	/** Text under the title. */
	description?: ReactNode;
	/** Accessible name of a table without `title`. */
	"aria-label"?: string;
	/** Acciones de la cabecera (buscar, exportar): a la vista, sin esconderlas. */
	actions?: ReactNode;
	/** Lo que se ve sin filas, como un `EmptyState`. @default "Sin datos" */
	empty?: ReactNode;
	/** Pie, por ejemplo una `Pagination`. */
	footer?: ReactNode;
	/**
	 * Alto de fila: `md` 72px - `sm` 56px.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/**
	 * Orden (controlado). La tabla ordena por esa columna las filas que recibe, y quien la usa solo guarda el orden. Con
	 * `Pagination`, ordena todas tú antes de cortar la página: si no, solo se ordena la que se ve.
	 */
	sort?: TableSort | null;
	/** Orden al principio (no controlado). */
	defaultSort?: TableSort | null;
	/** Avisa con la columna y el sentido al pulsar una cabecera ordenable. */
	onSortChange?: (sort: TableSort) => void;
	/** Primera columna para elegir filas: casilla (con la de cabecera), radio (una sola) o interruptor. */
	selection?: "checkbox" | "radio" | "toggle";
	/** Claves elegidas (controlado): el `id` de cada fila o su índice como texto. */
	selectedKeys?: string[];
	/** Rows chosen at the start (uncontrolled). */
	defaultSelectedKeys?: string[];
	/** Gets the keys of all the chosen rows. */
	onSelectionChange?: (keys: string[]) => void;
	/** Filas alternas en `bg-secondary`. */
	striped?: boolean;
	/** Texts of the table, to translate. */
	labels?: Partial<TableLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Tabla de datos en tarjeta con cabecera, columnas y pie opcional. Mínima: nada que no sea dato.
 * Si no cabe a lo ancho, se desplaza dentro de la tarjeta (también con teclado).
 */
export function Table<R = Record<string, unknown>>(props: TableProps<R>) {
	const { columns, sort, defaultSort, onSortChange, selection, striped } = props;
	const typed =
		!!selection ||
		!!striped ||
		sort !== undefined ||
		defaultSort !== undefined ||
		!!onSortChange ||
		columns.some((c) => c.type || c.sortable || c.help || c.narrow || c.wrap);
	return typed ? <TypedTable {...props} /> : <ClassicTable {...props} />;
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
			{/* Desplazamiento horizontal enfocable: con teclado también se puede recorrer una tabla ancha */}
			<div
				{...(titleId
					? { role: "region", "aria-labelledby": titleId }
					: label
						? { role: "region", "aria-label": label }
						: {})}
				// biome-ignore lint/a11y/noNoninteractiveTabindex: región desplazable; sin foco no se podría recorrer con teclado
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

/** La de siempre: su HTML no cambia. */
function ClassicTable<R>({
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
	className,
	"aria-label": label,
}: TableProps<R>) {
	const m = useMessages();
	const id = useId();
	const titleId = title ? `${id}-title` : undefined;
	return (
		<Card
			title={title}
			count={count}
			description={description}
			actions={actions}
			titleId={titleId}
			label={label}
			headingLevel={headingLevel}
			className={className}
			footer={footer}
		>
			<table
				aria-labelledby={titleId}
				aria-label={titleId ? undefined : label}
				className="w-full border-collapse"
			>
				<thead>
					<tr>
						{columns.map((c) => (
							<th
								key={c.key}
								scope="col"
								className={cx(
									"h-11 border-y border-secondary bg-secondary px-6 py-3 text-xs font-semibold whitespace-nowrap text-quaternary",
									c.align === "right" ? "text-right" : "text-left",
								)}
							>
								{c.label}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.length ? null : <EmptyRow span={columns.length}>{empty ?? m.table.empty}</EmptyRow>}
					{rows.map((row, i) => (
						<tr
							key={String((row as { id?: unknown }).id ?? i)}
							className="hover:bg-primary_hover [&:last-child>td]:border-b-0"
						>
							{columns.map((c) => (
								<td
									key={c.key}
									className={cx(
										"border-b border-secondary px-6 text-sm",
										size === "sm" ? "h-14 py-3" : "h-18 py-4",
										c.primary ? "font-medium text-primary" : "text-tertiary",
										c.align === "right" &&
											"text-right tabular-nums [&>.flex]:justify-end",
									)}
								>
									{c.render ? c.render(row) : (row as Record<string, ReactNode>)[c.key]}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</Card>
	);
}

/* --- Celdas --- */

function Stars({ value, label }: { value: number; label: string }) {
	return (
		<span role="img" aria-label={label} className="inline-flex gap-0.5">
			{[0, 1, 2, 3, 4].map((i) => {
				const fill = Math.max(0, Math.min(1, value - i));
				return (
					<svg
						key={i}
						width="20"
						height="20"
						viewBox="0 0 24 24"
						aria-hidden="true"
						className="flex-none"
					>
						<path
							d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.53L12 17.5l-5.87 3.07 1.12-6.53L2.5 9.41l6.56-.95L12 2.5z"
							fill="var(--bg-quaternary)"
						/>
						{fill > 0 ? (
							<path
								d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.53L12 17.5l-5.87 3.07 1.12-6.53L2.5 9.41l6.56-.95L12 2.5z"
								fill="var(--fg-warning-secondary)"
								style={
									fill < 1 ? { clipPath: `inset(0 ${100 - fill * 100}% 0 0)` } : undefined
								}
							/>
						) : null}
					</svg>
				);
			})}
		</span>
	);
}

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
				<span className="flex items-center gap-3">
					<span className="flex size-10 flex-none items-center justify-center [&_svg]:size-10">
						{v.icon ?? <File04 size={24} />}
					</span>
					<span className="flex min-w-0 flex-col">
						<span className="font-medium whitespace-nowrap text-primary">{v.name}</span>
						{v.size ? <span className="text-tertiary">{v.size}</span> : null}
					</span>
				</span>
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
			return <ProgressBar value={v} label="right" aria-label={name} className="min-w-40" />;
		}
		case "rating": {
			const v = Number(value);
			return <Stars value={v} label={t.rating(v)} />;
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

const compare = (a: unknown, b: unknown, locale: string) =>
	typeof a === "number" && typeof b === "number"
		? a - b
		: String(a).localeCompare(String(b), locale, { numeric: true, sensitivity: "base" });

function TypedTable<R>({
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
	const shown =
		sort && sortCol
			? keyed
					.map((item) => ({ ...item, value: by(item.row) }))
					.sort((a, b) => {
						// The rows with nothing to compare go last both ways
						const gone = Number(missing(a.value)) - Number(missing(b.value));
						if (gone || missing(a.value)) return gone;
						return (
							compare(a.value, b.value, m.locale) * (sort.direction === "ascending" ? 1 : -1)
						);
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
	const allOn = allKeys.length > 0 && allKeys.every((k) => selected.includes(k));
	const someOn = !allOn && allKeys.some((k) => selected.includes(k));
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
			{/* `relative`: los textos ocultos (`sr-only`, en posición absoluta) se miden contra la tabla, dentro de la región que se desplaza; sin él se miden fuera y ensanchan la página en móvil */}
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
						const on = selected.includes(key);
						return (
							<tr
								key={key}
								className={cx(
									"hover:bg-primary_hover [&:last-child>td]:border-b-0",
									striped && i % 2 === 1 && "bg-secondary",
									on && "bg-primary_hover",
								)}
							>
								{/* `relative` en la celda: las casillas nativas van ocultas en posición absoluta y, sin él, se salen de la región que se desplaza y ensanchan la página */}
								{selection ? (
									<td
										className={cx(
											"relative w-12 border-b border-secondary py-0 pr-0 pl-6",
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
													? "w-full min-w-24 wrap-break-word @xl:min-w-48"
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
