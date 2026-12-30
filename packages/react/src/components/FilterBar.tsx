import { FilterLines, SearchLg, XClose } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { OptionSelect } from "../internal/option-select.js";
import { removeAndFocus } from "../internal/removable.js";
import { es } from "../messages/es.js";
import { Button } from "./Button.js";
import { ButtonGroup, type ButtonGroupItem } from "./ButtonGroup.js";
import { Input } from "./Input.js";
import { Tag } from "./Tag.js";

/** The texts that the component brings, to replace or translate them. */
export interface FilterBarLabels {
	/** Nombre del grupo de vistas rápidas. @default "Vista" */
	segments: string;
	/** Nombre del buscador (el placeholder es `searchPlaceholder`). @default "Buscar" */
	search: string;
	/** The button that opens the filters. @default "Filtros" */
	filters: string;
	/** The button that removes all the filters. @default "Limpiar todo" */
	clear: string;
	/** The button that opens the rest of the filters, in `dropdowns-date`. @default "Más filtros" */
	moreFilters: string;
	/** The button that adds a condition, in `advanced`. @default "Añadir un filtro" */
	addFilter: string;
	/** Placeholder of the value of a condition. @default "Escribe un valor" */
	enterValue: string;
	/** Name of the field of the condition `n`. @default "Campo del filtro 1" */
	field: (n: number) => string;
	/** Name of the operator of the condition `n`. @default "Operador del filtro 1" */
	operator: (n: number) => string;
	/** Name of the value of the condition `n`. @default "Valor del filtro 1" */
	value: (n: number) => string;
	/** Name of the button that removes the condition `n`. @default "Quitar el filtro 1" */
	remove: (n: number) => string;
}

export interface FilterBarProps {
	/** Vistas rápidas, en un `ButtonGroup`. */
	segments?: ButtonGroupItem[];
	/** Vista elegida (controlado). */
	segmentValue?: string;
	/** Vista elegida al principio (no controlado). */
	defaultSegment?: string;
	/** Called with the `value` of the segment that was chosen. */
	onSegment?: (value: string) => void;
	/** Muestra el buscador (también aparece si pasas `onSearch`). */
	search?: boolean;
	/** Texto del buscador (controlado). Cámbialo en `onSearch`, y pasa `""` para vaciarlo. */
	searchValue?: string;
	/** Recibe el texto del buscador en cada cambio. */
	onSearch?: (query: string) => void;
	/**
	 * Placeholder del buscador.
	 * @default "Buscar"
	 */
	searchPlaceholder?: string;
	/** Abre los filtros que no caben en un `FilterMenu`, con `FilterPanel` en un `Slideout`. Sin él no hay botón Filtros. */
	onOpenFilters?: () => void;
	/** Filtros aplicados: se ven siempre, como `Tag` con su X. El botón Filtros muestra cuántos hay. */
	activeFilters?: ({ label: string } | string)[];
	/** Called with the index of the filter the user removed. */
	onRemoveFilter?: (index: number) => void;
	/** "Limpiar todo", junto a los filtros aplicados. Sin él no hay botón. */
	onClear?: () => void;
	/** Controles extra tras el buscador, como un `FilterMenu` o un `DatePicker`. */
	extra?: ReactNode;
	/** Textos que trae el componente, para sustituirlos. */
	labels?: Partial<FilterBarLabels>;
	/**
	 * Los ocho del Figma (`Filters bar`, `12232:376165`), como plantillas sobre estas props. Sin él, la barra de
	 * siempre. `simple`: búsqueda a la izquierda, `dates` y Filtros a la derecha. `tabs-search`: vistas, búsqueda y
	 * Filtros. `tabs-date`: vistas, `dates` y Filtros. `date`: `extra` (atajos de fecha) y `dates` a la izquierda,
	 * búsqueda y Filtros a la derecha. `dropdowns`: `fields` con su etiqueta y «Limpiar todo». `dropdowns-date`: además
	 * `dates`, «Más filtros» y la lupa. `advanced`: el constructor de `conditions` (inactivo sin condiciones, activo
	 * con ellas). En estrecho, Filtros queda en icono y la búsqueda ocupa el ancho.
	 */
	type?: FilterBarType;
	/** Selector de fechas, como un `DatePicker` de rango. */
	dates?: ReactNode;
	/** Campos con etiqueta de `dropdowns` y `dropdowns-date` (un `Select`, un `Input`…). */
	fields?: { label: string; control: ReactNode }[];
	/** Condiciones de `advanced`: campo, operador y valor. */
	conditions?: FilterCondition[];
	/** Campos que ofrecen las condiciones. */
	conditionFields?: { value: string; label: string }[];
	/** Operadores que ofrecen las condiciones. */
	conditionOperators?: { value: string; label: string }[];
	/** Called with the new conditions when they change. */
	onConditionsChange?: (conditions: FilterCondition[]) => void;
	/** En `dropdowns-date`, la lupa que abre la búsqueda. Sin él no hay lupa. */
	onOpenSearch?: () => void;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

export type FilterBarType =
	"simple" | "tabs-search" | "tabs-date" | "date" | "dropdowns" | "dropdowns-date" | "advanced";

/** A filter that is on, as a tag of the bar. */
export interface FilterCondition {
	/** What is filtered, such as `Status`. */
	field: string;
	/** How the field is compared, such as `is`. */
	operator: string;
	/** What the field is compared with. */
	value: string;
}

/** Barra encima de una tabla o lista: vista rápida, búsqueda, botón de filtros y filtros activos. */
export function FilterBar(props: FilterBarProps) {
	return props.type === undefined ? <ClassicFilterBar {...props} /> : <TypedFilterBar {...props} />;
}

/** The filters that are on, with their X. */
function ActiveFilters({
	list,
	onRemove,
	onClear,
	clear,
}: {
	list: NonNullable<FilterBarProps["activeFilters"]>;
	onRemove: FilterBarProps["onRemoveFilter"];
	onClear?: () => void;
	clear: string;
}) {
	return (
		<div className="flex flex-wrap items-center gap-2">
			{list.map((f, i) => (
				<Tag
					// biome-ignore lint/suspicious/noArrayIndexKey: el índice es lo que recibe onRemoveFilter
					key={i}
					size="md"
					onRemove={onRemove ? () => onRemove(i) : undefined}
				>
					{typeof f === "string" ? f : f.label}
				</Tag>
			))}
			{onClear ? (
				<Button hierarchy="link-gray" size="sm" onClick={onClear}>
					{clear}
				</Button>
			) : null}
		</div>
	);
}

/** La de siempre: su HTML no cambia. */
function ClassicFilterBar({
	segments,
	segmentValue,
	defaultSegment,
	onSegment,
	search,
	searchValue,
	onSearch,
	searchPlaceholder,
	onOpenFilters,
	activeFilters = [],
	onRemoveFilter,
	onClear,
	extra,
	labels,
	className,
}: FilterBarProps) {
	const t = {
		segments: es.view,
		search: es.search,
		filters: es.filters,
		clear: es.clearAll,
		...labels,
	};
	const count = activeFilters.length;
	return (
		<div className={cx("flex flex-col gap-3 font-body", className)}>
			<div className="flex flex-wrap items-center justify-between gap-3">
				{segments ? (
					<ButtonGroup
						items={segments}
						size="sm"
						value={segmentValue}
						defaultValue={defaultSegment}
						onChange={onSegment}
						aria-label={t.segments}
					/>
				) : null}
				<div className="flex min-w-0 grow flex-wrap items-center justify-end gap-3">
					{search || onSearch ? (
						// 296px, or its whole row when the row is under 448px: a container query would leave the bar with no
						// width of its own, and it would close up inside a flex row
						<div className="w-[296px] max-w-[max(296px,(448px-100%)*999)] grow">
							<Input
								size="sm"
								icon={SearchLg}
								placeholder={searchPlaceholder ?? t.search}
								aria-label={t.search}
								value={searchValue}
								onChange={onSearch ? (e) => onSearch(e.target.value) : undefined}
							/>
						</div>
					) : null}
					{extra}
					{onOpenFilters ? (
						<Button
							hierarchy="secondary"
							size="sm"
							iconLeading={FilterLines}
							onClick={onOpenFilters}
						>
							{t.filters}
							{count ? " " : null}
							{count ? (
								<span className="inline-flex min-w-5 justify-center rounded-full bg-utility-brand-50 px-1.5 text-xs font-medium text-utility-brand-700 tabular-nums inset-ring inset-ring-utility-brand-200">
									{count}
								</span>
							) : null}
						</Button>
					) : null}
				</div>
			</div>
			{count ? (
				<ActiveFilters
					list={activeFilters}
					onRemove={onRemoveFilter}
					onClear={onClear}
					clear={t.clear}
				/>
			) : null}
		</div>
	);
}

const NATIVE_INPUT =
	"h-9 w-full rounded-lg border-0 bg-primary px-3 font-body text-sm pointer-coarse:text-md/5 text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] placeholder:text-placeholder focus-visible:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none";

function TypedFilterBar({
	type,
	segments,
	segmentValue,
	defaultSegment,
	onSegment,
	searchValue,
	onSearch,
	searchPlaceholder,
	onOpenFilters,
	activeFilters = [],
	onRemoveFilter,
	onClear,
	extra,
	labels,
	dates,
	fields = [],
	conditions = [],
	conditionFields = [],
	conditionOperators = [],
	onConditionsChange,
	onOpenSearch,
	className,
}: FilterBarProps) {
	const t = {
		segments: es.view,
		search: es.search,
		filters: es.filters,
		clear: es.clearAll,
		moreFilters: es.filterRules.moreFilters,
		addFilter: es.filterRules.addAFilter,
		enterValue: es.filterRules.enterValue,
		field: es.filterRules.field,
		operator: es.filterRules.operator,
		value: es.filterRules.value,
		remove: es.filterRules.remove,
		...labels,
	};
	const count = activeFilters.length;
	const segmentsNode = segments ? (
		<ButtonGroup
			items={segments}
			size="sm"
			value={segmentValue}
			defaultValue={defaultSegment}
			onChange={onSegment}
			aria-label={t.segments}
		/>
	) : null;
	const search = (
		<div className="w-[296px] max-w-full @max-md:w-auto @max-md:flex-1">
			<Input
				size="sm"
				icon={SearchLg}
				placeholder={searchPlaceholder ?? t.search}
				aria-label={t.search}
				value={searchValue}
				onChange={onSearch ? (e) => onSearch(e.target.value) : undefined}
			/>
		</div>
	);
	const filtersButton = (label: string) =>
		onOpenFilters ? (
			<Button
				hierarchy="secondary"
				size="sm"
				iconLeading={FilterLines}
				onClick={onOpenFilters}
				// Narrow and without a count, only the icon is left: no gap or padding for the hidden text
				className={cx("@max-md:px-2!", !count && "@max-md:gap-0! @max-md:[&>span]:p-0!")}
			>
				<span className="@max-md:sr-only">{label}</span>
				{count ? " " : null}
				{count ? (
					<span className="inline-flex min-w-5 justify-center rounded-full bg-utility-brand-50 px-1.5 text-xs font-medium text-utility-brand-700 tabular-nums inset-ring inset-ring-utility-brand-200">
						{count}
					</span>
				) : null}
			</Button>
		) : null;
	const clearButton = onClear ? (
		<Button hierarchy="secondary" size="sm" onClick={onClear}>
			{t.clear}
		</Button>
	) : null;
	const clearAbove = type === "dropdowns" || type === "dropdowns-date";
	const fieldsNode = fields.length
		? fields.map((f) => (
				// biome-ignore lint/a11y/useSemanticElements: a fieldset cannot be a flex column in every browser
				<div
					key={f.label}
					role="group"
					aria-label={f.label}
					className="flex min-w-36 flex-col gap-1.5 @max-md:flex-1"
				>
					{/* The group already says it */}
					<span aria-hidden="true" className="text-sm font-medium text-secondary @max-md:hidden">
						{f.label}
					</span>
					{f.control}
				</div>
			))
		: null;
	const set = (i: number, patch: Partial<FilterCondition>) =>
		onConditionsChange?.(conditions.map((c, k) => (k === i ? { ...c, ...patch } : c)));

	// Only the search and the filters: they share the row in a phone too
	const oneRow = type === "simple" && !dates;
	let left: ReactNode = null;
	let right: ReactNode = null;
	if (type === "simple") {
		left = search;
		right = (
			<>
				{dates}
				{filtersButton(t.filters)}
			</>
		);
	} else if (type === "tabs-search") {
		left = segmentsNode;
		right = (
			<>
				{search}
				{filtersButton(t.filters)}
			</>
		);
	} else if (type === "tabs-date") {
		left = segmentsNode;
		right = (
			<>
				{dates}
				{filtersButton(t.filters)}
			</>
		);
	} else if (type === "date") {
		left = (
			<>
				{extra}
				{dates}
			</>
		);
		right = (
			<>
				{search}
				{filtersButton(t.filters)}
			</>
		);
	} else if (type === "dropdowns") {
		left = fieldsNode;
		right = clearButton;
	} else if (type === "dropdowns-date") {
		left = (
			<>
				{fieldsNode}
				{clearButton}
			</>
		);
		right = (
			<>
				{dates}
				{filtersButton(t.moreFilters)}
				{onOpenSearch ? (
					<Button
						hierarchy="secondary"
						size="sm"
						iconOnly={<SearchLg size={20} />}
						label={t.search}
						onClick={onOpenSearch}
					/>
				) : null}
			</>
		);
	} else {
		// advanced: una fila por condición; sin condiciones, solo el botón de añadir
		const add = () =>
			onConditionsChange?.([
				...conditions,
				{
					field: conditionFields[0]?.value ?? "",
					operator: conditionOperators[0]?.value ?? "",
					value: "",
				},
			]);
		left = (
			<div data-filters="" className="flex flex-col gap-3">
				<div className={cx("flex flex-col gap-3 @max-xl:gap-5", onOpenFilters && "@max-md:hidden")}>
					{(conditions.length ? conditions : [null]).map((c, i) => (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: las condiciones se editan por posición
							key={i}
							className="flex flex-wrap items-center gap-2"
						>
							{i === 0 ? (
								<Button
									hierarchy="secondary"
									size="sm"
									iconOnly={FilterLines}
									label={t.addFilter}
									data-add-filter=""
									onClick={add}
								/>
							) : (
								<span className="w-9" />
							)}
							{c ? (
								<>
									<div className="w-40 @max-xl:w-28 @max-xl:flex-1">
										<OptionSelect
											variant="field"
											size="sm"
											aria-label={t.field(i + 1)}
											value={c.field}
											options={conditionFields}
											onChange={(v) => set(i, { field: v })}
										/>
									</div>
									<div className="w-40 @max-xl:w-28 @max-xl:flex-1">
										<OptionSelect
											variant="field"
											size="sm"
											aria-label={t.operator(i + 1)}
											value={c.operator}
											options={conditionOperators}
											onChange={(v) => set(i, { operator: v })}
										/>
									</div>
									{/* The X never goes down alone: when they do not fit, the value and its X go under the field */}
									<div className="flex items-center gap-2 @max-xl:basis-full @max-xl:pl-11">
										<input
											aria-label={t.value(i + 1)}
											value={c.value}
											placeholder={t.enterValue}
											onChange={(e) => set(i, { value: e.target.value })}
											className={cx(
												NATIVE_INPUT,
												"w-44 @max-xl:min-w-0 @max-xl:flex-1",
											)}
										/>
										<Button
											hierarchy="tertiary"
											size="sm"
											iconOnly={<XClose size={20} />}
											label={t.remove(i + 1)}
											data-remove=""
											onClick={(e) => {
												const all = e.currentTarget.closest("[data-filters]");
												removeAndFocus(
													e.currentTarget,
													() =>
														onConditionsChange?.(
															conditions.filter((_, k) => k !== i),
														),
													() => all?.querySelector("[data-add-filter]"),
												);
											}}
										/>
									</div>
								</>
							) : null}
						</div>
					))}
				</div>
				{onOpenFilters ? (
					<div className="hidden @max-md:flex">
						<Button
							hierarchy="secondary"
							size="sm"
							iconLeading={FilterLines}
							onClick={onOpenFilters}
							className="w-full"
						>
							{conditions.length ? `${t.filters} (${conditions.length})` : t.filters}
						</Button>
					</div>
				) : null}
			</div>
		);
		right = conditions.length ? (
			<div className={cx(onOpenFilters && "@max-md:hidden")}>{clearButton}</div>
		) : null;
	}

	return (
		<div className={cx("@container flex flex-col gap-3 font-body", className)}>
			<div className="flex flex-wrap items-start justify-between gap-3">
				{left ? (
					<div
						className={cx(
							"flex min-w-0 flex-wrap items-end gap-3",
							oneRow ? "@max-md:flex-1" : "@max-md:w-full",
						)}
					>
						{left}
					</div>
				) : null}
				{right ? (
					<div
						className={cx(
							"ml-auto flex flex-wrap items-center gap-3 self-end @max-md:ml-0",
							!oneRow && "@max-md:w-full",
						)}
					>
						{right}
					</div>
				) : null}
			</div>
			{/* The types with `fields` already have their button to clear above */}
			{count && type !== "advanced" ? (
				<ActiveFilters
					list={activeFilters}
					onRemove={onRemoveFilter}
					onClear={clearAbove ? undefined : onClear}
					clear={t.clear}
				/>
			) : null}
		</div>
	);
}
