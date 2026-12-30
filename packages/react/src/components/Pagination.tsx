"use client";

import {
	ArrowLeft,
	ArrowRight,
	ChevronDown,
	ChevronLeft,
	ChevronLeftDouble,
	ChevronRight,
	ChevronRightDouble,
} from "@untitledui/icons";
import { type ReactNode, useEffect, useState } from "react";
import { cx } from "../internal/cx.js";
import type { IconComponent } from "../internal/icon.js";
import { useControllable } from "../internal/use-controllable.js";
import { Button } from "./Button.js";
import { useMessages } from "./RegulaMessages.js";

/** The texts that the component brings, to replace or translate them. */
export interface PaginationLabels {
	/** The button to the page before. @default "Anterior" */
	previous: string;
	/** The button to the page after. @default "Siguiente" */
	next: string;
	/** Nombre de la navegación. @default "Paginación" */
	nav: string;
	/** Nombre de cada número. @default (n) => `Página ${n}` */
	page: (n: number) => string;
	/** Texto de página actual de las variantes `card-*` y en estrecho. @default (n, total) => `Página ${n} de ${total}` */
	pageOf: (n: number, total: number) => string;
	/** Texto de cada tamaño de página. @default (n) => `${n} por página` */
	perPage: (n: number) => string;
	/** Nombre de la lista de tamaños de página. @default "Filas por página" */
	rowsPerPage: string;
	/** Delante del cuadro de página de `card-advanced`. @default "Página" */
	pageWord: string;
	/** Delante del cuadro de página de `card-advanced` con `align="center"`. @default "Mostrando página" */
	showingPage: string;
	/** Tras el cuadro de página. @default (total) => `de ${total}` */
	ofTotal: (total: number) => string;
	/** Nombre del cuadro de página. @default "Ir a la página" */
	goToPage: string;
	/** The button to the first page. @default "Primera página" */
	first: string;
	/** The button to the last page. @default "Última página" */
	last: string;
}

export type PaginationVariant =
	"page-default" | "page-minimal" | "card-default" | "card-minimal" | "card-advanced" | "card-button-group";

export type PaginationShape = "square" | "circle";

export interface PaginationProps {
	/** Número de páginas. */
	total: number;
	/** Página actual, desde 1 (controlado). */
	page?: number;
	/**
	 * Página al principio (no controlado).
	 * @default 1
	 */
	defaultPage?: number;
	/** Called with the page the user chose (from 1). */
	onChange?: (n: number) => void;
	/**
	 * Which controls it has. In a narrow place, the buttons are only icons and the numbers become "Page N of T".
	 * - `page-default`: the numbers between previous and next, which are plain text. For the foot of a page.
	 * - `page-minimal`: the same, with previous and next as buttons with a border.
	 * - `card-default`: the same as `page-minimal`, with the padding of a card. For the foot of a table.
	 * - `card-minimal`: "Page N of T" and the two buttons, with no numbers. `align`: `left`, `center` or `right`.
	 * - `card-advanced`: adds a field for the page, the rows per page, and first and last. `align`: `left` or `center`.
	 * - `card-button-group`: previous, the numbers and next joined in one bar. `align`: `left` or `right`.
	 * @default "page-minimal"
	 */
	variant?: PaginationVariant;
	/**
	 * Forma de los números.
	 * @default "square"
	 */
	shape?: PaginationShape;
	/**
	 * Alineación de `card-minimal` (`right` por defecto), `card-advanced` (`left` por defecto) y `card-button-group`
	 * (`right` por defecto).
	 */
	align?: "left" | "center" | "right";
	/** Tamaños de página de la lista. En `card-advanced` parte de 10, 25, 50 y 100; en `card-minimal`, sin ellos no hay lista. */
	pageSizes?: number[];
	/** Tamaño de página elegido (controlado). */
	pageSize?: number;
	/** Tamaño de página al principio (no controlado). Por defecto, el primero de `pageSizes`. */
	defaultPageSize?: number;
	/** Called with the new number of rows per page. */
	onPageSizeChange?: (n: number) => void;
	/** Textos que trae el componente, para sustituirlos. */
	labels?: Partial<PaginationLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Números que se muestran: todos hasta 7 páginas; con más, recorta con "…". */
export function pageList(current: number, total: number): (number | "…")[] {
	if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
	if (current <= 3 || current >= total - 2) return [1, 2, 3, "…", total - 2, total - 1, total];
	return [1, "…", current - 1, current, current + 1, "…", total];
}

const NUMBER =
	"tabular-nums cursor-pointer border-0 bg-transparent font-body text-sm font-medium text-quaternary transition-colors duration-100 hover:bg-primary_hover hover:text-secondary focus-visible:shadow-focus-ring focus-visible:outline-none aria-[current=page]:bg-primary_hover aria-[current=page]:text-secondary";
// Narrow is the width of the control itself, not of the window: numbers and texts fit from 36rem
const NARROW_ICON = "@max-xl:gap-0! @max-xl:px-2! @max-xl:[&>span]:p-0!";
const HIDE_NARROW = "@max-xl:hidden";

interface Ctx {
	/** The page that is showing, from 1. */
	current: number;
	/** How many pages there are. */
	pages: number;
	/** Goes to a page. */
	go: (n: number) => void;
	/** The texts of the control. */
	text: PaginationLabels;
	/** How the control looks. */
	shape: PaginationShape;
}

type NumberSize = "size-9" | "size-10";

function Numbers({ ctx, size, grouped }: { ctx: Ctx; size: NumberSize; grouped?: boolean }) {
	const { current, pages, go, text, shape } = ctx;
	const round = shape === "circle" ? "rounded-full" : "rounded-lg";
	return (
		<>
			<div className={cx("flex", grouped ? "gap-0" : "gap-0.5", HIDE_NARROW)}>
				{pageList(current, pages).map((n, i) =>
					n === "…" ? (
						<span
							// biome-ignore lint/suspicious/noArrayIndexKey: puede haber dos huecos; su posición los distingue
							key={`gap-${i}`}
							aria-hidden="true"
							className={cx(
								"text-center text-sm text-quaternary",
								size === "size-9" ? "w-9 leading-9" : "w-10 leading-10",
								grouped && "border-0 border-l border-solid border-primary",
							)}
						>
							…
						</span>
					) : (
						<button
							key={n}
							type="button"
							aria-label={text.page(n)}
							aria-current={n === current ? "page" : undefined}
							onClick={() => go(n)}
							className={cx(
								NUMBER,
								size,
								grouped ? "rounded-none border-l! border-solid border-primary" : round,
							)}
						>
							{n}
						</button>
					),
				)}
			</div>
			<span className="text-sm font-medium text-secondary @xl:hidden">
				{text.pageOf(current, pages)}
			</span>
		</>
	);
}

function Nav({
	ctx,
	dir,
	tone,
	grouped,
}: {
	ctx: Ctx;
	dir: "previous" | "next";
	tone: "secondary" | "tertiary";
	grouped?: boolean;
}) {
	const { current, pages, go, text } = ctx;
	const previous = dir === "previous";
	return (
		<Button
			hierarchy={tone}
			size="sm"
			{...(previous ? { iconLeading: ArrowLeft } : { iconTrailing: ArrowRight })}
			// Not `disabled`: a button that turns off with the focus loses it
			aria-disabled={(previous ? current <= 1 : current >= pages) || undefined}
			onClick={() => go(previous ? current - 1 : current + 1)}
			className={cx(NARROW_ICON, grouped && "rounded-none")}
		>
			<span className="@max-xl:sr-only">{previous ? text.previous : text.next}</span>
		</Button>
	);
}

function Step({
	ctx,
	dir,
	to,
	label,
	icon,
}: {
	ctx: Ctx;
	dir: "previous" | "next";
	to: number;
	label: string;
	icon: IconComponent;
}) {
	const disabled = dir === "previous" ? ctx.current <= 1 : ctx.current >= ctx.pages;
	return (
		<Button
			hierarchy="secondary"
			size="sm"
			iconOnly={icon}
			label={label}
			aria-disabled={disabled || undefined}
			onClick={() => ctx.go(to)}
		/>
	);
}

function PageSizeSelect({
	sizes,
	value,
	onChange,
	text,
	plain,
}: {
	sizes: number[];
	value: number;
	onChange: (n: number) => void;
	text: PaginationLabels;
	plain?: boolean;
}) {
	// `<select>` nativo y no `Select`: este con su lista de React Aria sumaba ~80 kB a todo el que pagina una tabla
	return (
		<span className="relative inline-flex items-center">
			<select
				aria-label={text.rowsPerPage}
				value={value}
				onChange={(e) => onChange(Number(e.target.value))}
				className="h-9 min-w-24 cursor-pointer appearance-none rounded-lg border-0 bg-primary py-0 pr-8 pl-3 font-body text-sm pointer-coarse:text-md/5 font-medium text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] focus-visible:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none"
			>
				{/* The size of the app may not be one of the list, and the first one would show */}
				{(sizes.includes(value) ? sizes : [...sizes, value].sort((a, b) => a - b)).map((n) => (
					<option key={n} value={n}>
						{plain ? n : text.perPage(n)}
					</option>
				))}
			</select>
			<span className="pointer-events-none absolute right-2.5 flex text-fg-quaternary">
				<ChevronDown size={16} />
			</span>
		</span>
	);
}

function PageInput({ ctx }: { ctx: Ctx }) {
	const [draft, setDraft] = useState(String(ctx.current));
	useEffect(() => setDraft(String(ctx.current)), [ctx.current]);
	const commit = () => {
		const n = Math.round(Number(draft));
		if (draft !== "" && Number.isFinite(n) && n >= 1 && n <= ctx.pages) ctx.go(n);
		else setDraft(String(ctx.current));
	};
	return (
		<input
			type="text"
			inputMode="numeric"
			aria-label={ctx.text.goToPage}
			value={draft}
			onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
			onBlur={commit}
			onKeyDown={(e) => {
				if (e.key === "Enter") commit();
			}}
			className="h-9 w-10 pointer-coarse:w-12 rounded-lg border-0 bg-primary px-2 text-center font-body text-sm pointer-coarse:text-md/5 text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] focus-visible:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none"
		/>
	);
}

const ROW =
	"@container flex w-full items-center gap-3 font-body shadow-[inset_0_1px_0_var(--border-secondary)]";
const CARD = "px-6 pt-3 pb-4 max-md:px-4 max-md:py-3";

/** Paginación de tabla, de página o de tarjeta, separada del contenido por una línea `border-secondary`. */
export function Pagination({
	total,
	page,
	defaultPage = 1,
	onChange,
	variant = "page-minimal",
	shape = "square",
	align,
	pageSizes,
	pageSize,
	defaultPageSize,
	onPageSizeChange,
	labels,
	className,
}: PaginationProps) {
	const m = useMessages();
	const [rawCurrent, setCurrent] = useControllable(page, defaultPage);
	const sizes = pageSizes ?? (variant === "card-advanced" ? [10, 25, 50, 100] : undefined);
	const [size, setSize] = useControllable(pageSize, defaultPageSize ?? sizes?.[0] ?? 10, onPageSizeChange);
	const pages = Math.max(1, total);
	// `total` can shrink below the page we are on
	const current = Math.min(Math.max(rawCurrent, 1), pages);
	const text: PaginationLabels = {
		previous: m.previous,
		next: m.next,
		nav: m.pagination,
		pageWord: m.page,
		...m.paginationLabels,
		...labels,
	};
	const go = (n: number) => {
		if (n < 1 || n > pages || n === current) return;
		setCurrent(n);
		onChange?.(n);
	};
	const ctx: Ctx = { current, pages, go, text, shape };

	let body: ReactNode;
	let root: string;
	if (variant === "card-minimal") {
		const side = align ?? "right";
		const info = (
			<div className="flex items-center gap-3">
				<span className="whitespace-nowrap text-sm font-medium text-secondary">
					{text.pageOf(current, pages)}
				</span>
				{sizes ? (
					<span className={HIDE_NARROW}>
						<PageSizeSelect sizes={sizes} value={size} onChange={setSize} text={text} />
					</span>
				) : null}
			</div>
		);
		const buttons = (
			<div className="flex gap-3">
				<Nav ctx={ctx} dir="previous" tone="secondary" />
				<Nav ctx={ctx} dir="next" tone="secondary" />
			</div>
		);
		root = cx(CARD, "justify-between");
		body =
			side === "center" ? (
				<>
					<Nav ctx={ctx} dir="previous" tone="secondary" />
					{info}
					<Nav ctx={ctx} dir="next" tone="secondary" />
				</>
			) : side === "left" ? (
				<>
					{buttons}
					{info}
				</>
			) : (
				<>
					{info}
					{buttons}
				</>
			);
	} else if (variant === "card-button-group") {
		root = cx(CARD, align === "left" ? "justify-start" : "justify-end");
		body = (
			// The border goes on top: under the buttons, the background of the current page covers it
			<div className="relative inline-flex items-center overflow-hidden rounded-lg bg-primary shadow-xs after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--border-primary)] after:content-['']">
				<Nav ctx={ctx} dir="previous" tone="tertiary" grouped />
				<Numbers ctx={ctx} size="size-9" grouped />
				<span className="inline-flex border-0 border-l border-solid border-primary">
					<Nav ctx={ctx} dir="next" tone="tertiary" grouped />
				</span>
			</div>
		);
	} else if (variant === "card-advanced") {
		const center = align === "center";
		root = cx(CARD, "flex-wrap justify-between gap-y-3");
		const rows = sizes ? (
			<span
				className={cx(
					"inline-flex items-center gap-2 whitespace-nowrap text-sm text-secondary",
					HIDE_NARROW,
				)}
			>
				<span>{text.rowsPerPage}</span>
				<PageSizeSelect sizes={sizes} value={size} onChange={setSize} text={text} plain />
			</span>
		) : null;
		body = (
			<>
				<div
					className={cx(
						"flex items-center gap-3 whitespace-nowrap text-sm text-secondary",
						HIDE_NARROW,
					)}
				>
					<span className="inline-flex items-center gap-2">
						<span>{center ? text.showingPage : text.pageWord}</span>
						<PageInput ctx={ctx} />
						<span>{text.ofTotal(pages)}</span>
					</span>
					{center ? null : rows}
				</div>
				<div className="flex items-center gap-2">
					<Step ctx={ctx} dir="previous" to={1} label={text.first} icon={ChevronLeftDouble} />
					<Step
						ctx={ctx}
						dir="previous"
						to={current - 1}
						label={text.previous}
						icon={ChevronLeft}
					/>
					<Numbers ctx={ctx} size="size-9" />
					<Step ctx={ctx} dir="next" to={current + 1} label={text.next} icon={ChevronRight} />
					<Step ctx={ctx} dir="next" to={pages} label={text.last} icon={ChevronRightDouble} />
				</div>
				{center ? rows : null}
			</>
		);
	} else if (variant === "page-default") {
		root = "pt-3 justify-between";
		body = (
			<>
				<Nav ctx={ctx} dir="previous" tone="tertiary" />
				<Numbers ctx={ctx} size="size-9" />
				<Nav ctx={ctx} dir="next" tone="tertiary" />
			</>
		);
	} else {
		const card = variant === "card-default";
		root = cx("justify-between", card ? CARD : "pt-3");
		body = (
			<>
				<Nav ctx={ctx} dir="previous" tone="secondary" />
				<Numbers ctx={ctx} size={card ? "size-9" : "size-10"} />
				<Nav ctx={ctx} dir="next" tone="secondary" />
			</>
		);
	}

	return (
		<nav aria-label={text.nav} className={cx(ROW, root, className)}>
			{body}
		</nav>
	);
}
