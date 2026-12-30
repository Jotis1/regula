"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import { Tabs as AriaTabs, Tab, TabList, TabPanel } from "react-aria-components";
import { cx } from "../internal/cx.js";
import { Indicator, type LastIndicator } from "../internal/indicator.js";
import { Link } from "../internal/link.js";
import { OptionSelect } from "../internal/option-select.js";
import { useControllable } from "../internal/use-controllable.js";

// El paquete no depende de los tipos de Node: el empaquetador de la app sustituye `process.env.NODE_ENV`
declare const process: { env: { NODE_ENV?: string } } | undefined;

export type TabsVariant =
	"underline" | "button-brand" | "button-gray" | "button-border" | "button-minimal" | "line";
export type TabsOrientation = "horizontal" | "vertical";
export type TabsSize = "sm" | "md";

/** A tab, or a link with `href`. */
export interface TabItem {
	/** Identifies the tab in `value` and in `onChange`. */
	id: string;
	/** The text of the tab. */
	label: ReactNode;
	/** Contador junto a la etiqueta (por ejemplo, elementos sin leer). */
	count?: number;
	/**
	 * Destino del elemento. Si todos los elementos llevan `href`, `Tabs` deja de ser un `tablist` y se pinta como una
	 * `<nav>` de enlaces con el mismo aspecto: el actual lleva `aria-current` (`location` si el `href` es un ancla, `page`
	 * si no). Si solo lo llevan algunos, se avisa en desarrollo y se pinta como `tablist`.
	 */
	href?: string;
}

export interface TabsProps {
	/** The tabs, in order. */
	items: TabItem[];
	/** Pestaña activa (controlado). */
	value?: string;
	/** Pestaña activa al principio (no controlado). Si falta, la primera. */
	defaultValue?: string;
	/** Called with the id of the tab that was chosen. */
	onChange?: (id: string) => void;
	/**
	 * `horizontal` o `vertical`: apila las pestañas y se recorre con ↑ y ↓. En vertical, por debajo del ancho de escritorio
	 * (`lg`), la lista pasa a un desplegable con las mismas opciones.
	 * @default "horizontal"
	 */
	orientation?: TabsOrientation;
	/**
	 * How the chosen tab is marked.
	 * - `underline`: a line under it. For the sections of a page. In vertical, it is painted as `line`.
	 * - `button-brand`: a tint of the brand colour behind it. When the navigation is the main thing.
	 * - `button-gray`: a grey background behind it. The same as `button-brand`, but quieter.
	 * - `button-border`: a segmented control: all the tabs in a grey box with a border. For inside a card.
	 * - `button-minimal`: the same segmented control, with no border.
	 * - `line`: a line on its left, for `orientation="vertical"`. In horizontal, it is painted as `underline`.
	 * @default "underline"
	 */
	variant?: TabsVariant;
	/**
	 * Alto: `sm` 36 - `md` 44.
	 * @default "sm"
	 */
	size?: TabsSize;
	/**
	 * Las pestañas se reparten todo el ancho disponible (`Full width` del Figma). Solo en horizontal: en vertical la
	 * lista ya ocupa su columna.
	 * @default false
	 */
	fullWidth?: boolean;
	/** Nombre de la lista de pestañas para lectores de pantalla. */
	"aria-label"?: string;
	/**
	 * Contenido de la pestaña activa (ampliación sobre la guía). Si llega, se pinta en un `tabpanel` enlazado a su
	 * pestaña; si no, el componente es solo la lista y tú pintas el contenido.
	 */
	children?: (id: string) => ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const LIST: Record<TabsVariant, string> = {
	underline: "gap-3 shadow-[inset_0_-1px_0_var(--border-secondary)]",
	"button-brand": "",
	"button-gray": "",
	"button-border":
		"inline-flex w-fit rounded-lg bg-secondary_alt p-1 shadow-[inset_0_0_0_1px_var(--border-secondary)]",
	"button-minimal": "inline-flex w-fit rounded-lg bg-secondary_alt",
	line: "gap-0.5",
};

const TAB: Record<TabsVariant, string> = {
	underline: "h-auto rounded-none px-1 pt-0 pb-3 data-selected:text-brand-secondary",
	"button-brand":
		"data-hovered:bg-brand-primary_alt data-hovered:text-brand-secondary data-selected:text-brand-secondary",
	"button-gray": "data-hovered:bg-primary_hover data-hovered:text-secondary data-selected:text-secondary",
	"button-border": "data-selected:text-secondary",
	"button-minimal": "data-hovered:text-secondary data-selected:text-secondary",
	line: "h-auto rounded-none py-2 data-selected:text-brand-secondary",
};

// El mismo aspecto para los enlaces: `aria-current` hace de «seleccionada», y `hover:` y `focus-visible:`, de los estados de
// React Aria. Van escritos enteros para que Tailwind los encuentre.
const LINK_TAB: Record<TabsVariant, string> = {
	underline: "h-auto rounded-none px-1 pt-0 pb-3 aria-[current]:text-brand-secondary",
	"button-brand":
		"hover:bg-brand-primary_alt hover:text-brand-secondary aria-[current]:text-brand-secondary",
	"button-gray": "hover:bg-primary_hover hover:text-secondary aria-[current]:text-secondary",
	"button-border": "aria-[current]:text-secondary",
	"button-minimal": "hover:text-secondary aria-[current]:text-secondary",
	line: "h-auto rounded-none py-2 aria-[current]:text-brand-secondary",
};

// Lo que marca la elegida. Va por debajo del texto de todas (`-z-10` en la lista, que lleva `isolate`), porque al deslizarse
// pasa por encima de las vecinas.
const INDICATOR: Record<TabsVariant, string> = {
	underline: "inset-x-0 bottom-0 h-0.5 bg-fg-brand-primary_alt",
	"button-brand": "inset-0 rounded-md bg-brand-primary_alt",
	"button-gray": "inset-0 rounded-md bg-primary_hover",
	"button-border": "inset-0 rounded-md bg-primary_alt shadow-sm",
	"button-minimal": "inset-0 rounded-md bg-primary shadow-sm",
	line: "inset-y-0 left-0 w-0.5 bg-fg-brand-primary_alt",
};

/** The tabs that do not fit scroll in here. The margin leaves room for the focus ring. */
const SCROLLER = "-m-1 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/** Pestañas para cambiar entre vistas hermanas dentro de una página. Flechas, Inicio y Fin mueven la selección. */
export function Tabs({
	items,
	value,
	defaultValue,
	onChange,
	orientation = "horizontal",
	variant: givenType = "underline",
	size = "sm",
	fullWidth = false,
	children,
	className,
	...rest
}: TabsProps) {
	const [current, setCurrent] = useControllable<string | undefined>(value, defaultValue ?? items[0]?.id);
	const vertical = orientation === "vertical";
	const stretch = fullWidth && !vertical;
	// La raya lateral solo tiene sentido en vertical, y la raya inferior solo en horizontal
	const type: TabsVariant =
		givenType === "line" && !vertical
			? "underline"
			: givenType === "underline" && vertical
				? "line"
				: givenType;
	const choose = (id: string) => {
		if (id === current) return;
		setCurrent(id);
		onChange?.(id);
	};
	const last: LastIndicator = useRef(null);
	const scroller = useRef<HTMLDivElement>(null);
	// Only the list moves: `scrollIntoView` would move the page too
	// biome-ignore lint/correctness/useExhaustiveDependencies: it runs when the chosen tab changes
	useLayoutEffect(() => {
		const box = scroller.current;
		const tab = box?.querySelector("[aria-selected=true],[aria-current]")?.getBoundingClientRect();
		if (!box || !tab) return;
		const view = box.getBoundingClientRect();
		if (tab.left < view.left + 4) box.scrollLeft += tab.left - view.left - 4;
		else if (tab.right > view.right - 4) box.scrollLeft += tab.right - view.right + 4;
	}, [current]);
	const withHref = items.filter((item) => item.href != null).length;
	const linked = items.length > 0 && withHref === items.length;
	if (withHref > 0 && !linked && typeof process !== "undefined" && process.env.NODE_ENV !== "production")
		console.warn(
			"Tabs: solo algunos elementos llevan `href`. Para pintar enlaces, todos tienen que llevarlo; se pintan como pestañas.",
		);
	if (linked) {
		const list = (
			<ul
				// `PageHeader` hides its own line when it finds this one
				data-tabs-line={type === "underline" || undefined}
				className={cx(
					"isolate m-0 flex list-none gap-1 p-0 font-body",
					vertical ? "flex-col items-stretch" : "min-w-max",
					stretch ? LIST[type].replace("inline-flex w-fit", "flex w-full") : LIST[type],
				)}
			>
				{items.map((item) => (
					<li key={item.id} className={cx(stretch && "flex flex-1")}>
						<Link
							href={item.href}
							aria-current={
								item.id === current
									? item.href?.startsWith("#")
										? "location"
										: "page"
									: undefined
							}
							className={cx(
								"group relative inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 font-semibold text-quaternary no-underline outline-none transition-colors duration-100 hover:text-secondary focus-visible:shadow-focus-ring",
								size === "md" ? "h-11 text-md" : "h-9 text-sm",
								vertical && "w-full justify-start",
								stretch && "flex-1 justify-center",
								LINK_TAB[type],
							)}
						>
							{/* En todos: un índice estático mueve `aria-current` con un script, y la marca lo sigue */}
							<Indicator
								last={last}
								on={item.id === current}
								className={cx(
									"absolute -z-10 not-group-aria-[current]:hidden",
									INDICATOR[type],
								)}
							/>
							{item.label}
							{item.count != null ? (
								<span className="rounded-full bg-utility-neutral-50 px-2 text-xs font-medium text-utility-neutral-700 inset-ring inset-ring-utility-neutral-200 group-aria-[current]:bg-utility-brand-50 group-aria-[current]:text-utility-brand-700 group-aria-[current]:inset-ring-utility-brand-200">
									{item.count}
								</span>
							) : null}
						</Link>
					</li>
				))}
			</ul>
		);
		return (
			<nav
				aria-label={rest["aria-label"]}
				className={cx(!vertical && "min-w-0", className) || undefined}
			>
				{vertical ? (
					list
				) : (
					<div ref={scroller} className={SCROLLER}>
						{list}
					</div>
				)}
			</nav>
		);
	}
	const list = (
		<TabList
			// `PageHeader` hides its own line when it finds this one
			data-tabs-line={type === "underline" || undefined}
			aria-label={rest["aria-label"]}
			className={cx(
				"isolate flex gap-1 font-body",
				// Vertical: columna en escritorio y, por debajo de `lg`, el desplegable ocupa su lugar
				vertical ? "max-lg:hidden flex-col items-stretch lg:flex-none" : "min-w-max",
				// Los segmentados son `inline-flex w-fit`: a todo el ancho pasan a `flex w-full`
				stretch ? LIST[type].replace("inline-flex w-fit", "flex w-full") : LIST[type],
			)}
		>
			{items.map((item) => (
				<Tab
					key={item.id}
					id={item.id}
					// Sin paneles, React Aria apuntaría aria-controls a un id que no existe
					render={
						children
							? undefined
							: ({ "aria-controls": _, ...props }) => <div {...(props as object)} />
					}
					className={cx(
						"group relative inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 font-semibold text-quaternary outline-none transition-colors duration-100 data-hovered:text-secondary data-focus-visible:shadow-focus-ring",
						size === "md" ? "h-11 text-md" : "h-9 text-sm",
						vertical && "justify-start",
						stretch && "flex-1 justify-center",
						TAB[type],
					)}
				>
					{item.id === current ? (
						<Indicator last={last} className={cx("absolute -z-10", INDICATOR[type])} />
					) : null}
					{item.label}
					{item.count != null ? (
						<span className="rounded-full bg-utility-neutral-50 px-2 text-xs font-medium text-utility-neutral-700 inset-ring inset-ring-utility-neutral-200 group-data-selected:bg-utility-brand-50 group-data-selected:text-utility-brand-700 group-data-selected:inset-ring-utility-brand-200">
							{item.count}
						</span>
					) : null}
				</Tab>
			))}
		</TabList>
	);
	return (
		<AriaTabs
			selectedKey={current}
			orientation={orientation}
			onSelectionChange={(key) => choose(String(key))}
			className={cx(vertical ? "flex flex-col gap-4 lg:flex-row lg:gap-6" : "min-w-0", className)}
		>
			{vertical ? (
				list
			) : (
				<div ref={scroller} className={SCROLLER}>
					{list}
				</div>
			)}
			{vertical ? (
				// El desplegable de por debajo de `lg`: las mismas opciones, enlazado al mismo estado. Con `display: none` en
				// escritorio, no cuenta para los lectores.
				// La misma caja que el campo de `Select` sin etiqueta ni pista. Se usa `OptionSelect` y no `Select` para no traer el
				// buscador y las etiquetas de `Select` a quien solo pinta pestañas.
				<div className="lg:hidden">
					<div className="flex min-w-0 flex-col gap-1.5 font-body">
						<OptionSelect
							variant="field"
							aria-label={rest["aria-label"]}
							size={size}
							value={current}
							onChange={choose}
							options={items.map((item) => ({
								value: item.id,
								label: item.label,
								supporting: item.count != null ? item.count : undefined,
								textValue: typeof item.label === "string" ? item.label : item.id,
							}))}
						/>
					</div>
				</div>
			) : null}
			{children
				? items.map((item) => (
						<TabPanel
							key={item.id}
							id={item.id}
							className={cx(
								"rounded-md outline-none data-focus-visible:shadow-focus-ring",
								vertical ? "min-w-0 flex-1" : "mt-4",
							)}
						>
							{children(item.id)}
						</TabPanel>
					))
				: null}
		</AriaTabs>
	);
}
