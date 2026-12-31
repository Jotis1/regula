import { FilterLines, SearchLg, XClose } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { OptionSelect } from "../internal/option-select.js";
import { removeAndFocus } from "../internal/removable.js";
import { Named } from "../internal/said.js";
import { said, saidLabel, say } from "../internal/say.js";
import type { Words } from "../internal/tell.js";
import { Button } from "./Button.js";
import { ButtonGroup, type ButtonGroupItem } from "./ButtonGroup.js";
import { Input } from "./Input.js";
import { Tag } from "./Tag.js";

/** The texts that the component brings, to replace or translate them. */
export interface FilterBarLabels {
	/** Name of the group of quick views. @default "Vista" */
	segments: string;
	/** Name of the search box (the placeholder is `searchPlaceholder`). @default "Buscar" */
	search: string;
	/** Placeholder of the search box. By default, the text of `search`. */
	searchPlaceholder: string;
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
	/** Quick views, in a `ButtonGroup`. */
	segments?: ButtonGroupItem[];
	/** Chosen view (controlled). */
	segment?: string;
	/** View chosen at the start (uncontrolled). */
	defaultSegment?: string;
	/** Called with the `value` of the segment that was chosen. */
	onSegmentChange?: (value: string) => void;
	/** Shows the search box (it also appears if you pass `searchValue` or `onSearchChange`). */
	search?: boolean;
	/** Text of the search box (controlled). Change it in `onSearchChange`, and pass `""` to empty it. */
	searchValue?: string;
	/** Receives the text of the search box on each change. */
	onSearchChange?: (query: string) => void;
	/**
	 * Opens the filters that do not fit in a `FilterMenu`, with `FilterPanel` in a `Slideout`. Without it there is no
	 * "Filtros" button.
	 */
	onOpenFilters?: () => void;
	/**
	 * Applied filters: always in view, as `Tag` with its X, except in `advanced`. The "Filtros" button shows how many
	 * there are.
	 */
	activeFilters?: ({ label: string } | string)[];
	/** Called with the index of the filter the user removed. */
	onRemoveFilter?: (index: number) => void;
	/** "Limpiar todo", next to the applied filters. Without it there is no button. */
	onClear?: () => void;
	/**
	 * Extra controls, such as a `FilterMenu` or a `DatePicker`: after the search box in `tabs-search` and before
	 * `dates` in `date`.
	 */
	extra?: ReactNode;
	/** Texts the component brings, to replace them. */
	labels?: Partial<FilterBarLabels>;
	// Figma `Filters bar`, `12232:376165`
	/**
	 * Which filters it has, and where. Each one uses its own props. In a narrow place, the filters button is only an icon.
	 * - `simple`: the search on the left, and `dates` and the filters button on the right.
	 * - `tabs-search`: the views (`segments`) on the left, and the search, `extra` and the filters button on the right.
	 * - `tabs-date`: the views (`segments`) on the left, and `dates` and the filters button on the right.
	 * - `date`: `extra` (shortcuts of dates) and `dates` on the left, and the search and the filters button on the right.
	 * - `dropdowns`: the `fields`, each with its label, and a button to clear them all.
	 * - `dropdowns-date`: the same, with `dates`, a button for more filters and a magnifying glass.
	 * - `advanced`: rules that the user builds, one per row: field, operator and value (`conditions`).
	 * @default "tabs-search"
	 */
	variant?: FilterBarVariant;
	/** Date selector, such as a `DatePicker` with a range. */
	dates?: ReactNode;
	/** Fields with a label of `dropdowns` and `dropdowns-date` (a `Select`, an `Input`…). */
	fields?: { label: string; control: ReactNode }[];
	/** Conditions of `advanced`: field, operator and value. */
	conditions?: FilterCondition[];
	/** Fields that the conditions offer. */
	conditionFields?: { value: string; label: string }[];
	/** Operators that the conditions offer. */
	conditionOperators?: { value: string; label: string }[];
	/** Called with the new conditions when they change. */
	onConditionsChange?: (conditions: FilterCondition[]) => void;
	/** In `dropdowns-date`, the magnifying glass that opens the search. Without it there is no magnifying glass. */
	onOpenSearch?: () => void;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

export type FilterBarVariant =
	"simple" | "tabs-search" | "tabs-date" | "date" | "dropdowns" | "dropdowns-date" | "advanced";

/** A condition of `advanced`: what is filtered, how and with what. */
export interface FilterCondition {
	/** What is filtered, such as `Status`. */
	field: string;
	/** How the field is compared, such as `is`. */
	operator: string;
	/** What the field is compared with. */
	value: string;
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
	clear: Words;
}) {
	return (
		<div className="flex flex-wrap items-center gap-2">
			{list.map((f, i) => (
				<Tag
					// biome-ignore lint/suspicious/noArrayIndexKey: the index is what onRemoveFilter gets
					key={i}
					size="md"
					onRemove={onRemove ? () => onRemove(i) : undefined}
				>
					{typeof f === "string" ? f : f.label}
				</Tag>
			))}
			{onClear ? (
				<Button hierarchy="link-gray" size="sm" onClick={onClear}>
					{said(clear)}
				</Button>
			) : null}
		</div>
	);
}

const NATIVE_INPUT =
	"h-9 w-full rounded-lg border-0 bg-primary px-3 font-body text-sm pointer-coarse:text-md/5 text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] placeholder:text-placeholder focus-visible:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none";

/** Bar above a table or list: quick view, search, filters button and active filters. */
export function FilterBar({
	variant = "tabs-search",
	segments,
	segment,
	defaultSegment,
	onSegmentChange,
	search: withSearch,
	searchValue,
	onSearchChange,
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
	const filters = labels?.filters ?? say("filters");
	const searchName = labels?.search ?? say("search");
	const clear = labels?.clear ?? say("clearAll");
	const count = activeFilters.length;
	const segmentsNode = segments ? (
		<Named
			as={ButtonGroup}
			items={segments}
			size="sm"
			value={segment}
			defaultValue={defaultSegment}
			onChange={onSegmentChange}
			aria-label={labels?.segments ?? say("view")}
		/>
	) : null;
	const search =
		withSearch || searchValue !== undefined || onSearchChange ? (
			<div className="w-[296px] max-w-full @max-md:w-auto @max-md:flex-1">
				<Named
					as={Input}
					size="sm"
					iconLeading={SearchLg}
					placeholder={labels?.searchPlaceholder ?? searchName}
					aria-label={searchName}
					value={searchValue}
					onChange={onSearchChange ? (e) => onSearchChange(e.target.value) : undefined}
				/>
			</div>
		) : null;
	const filtersButton = (label: Words) =>
		onOpenFilters ? (
			<Button
				hierarchy="secondary"
				size="sm"
				iconLeading={FilterLines}
				onClick={onOpenFilters}
				// Narrow and without a count, only the icon is left: no gap or padding for the hidden text
				className={cx("@max-md:px-2!", !count && "@max-md:gap-0! @max-md:[&>span]:p-0!")}
			>
				<span className="@max-md:sr-only">{said(label)}</span>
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
			{said(clear)}
		</Button>
	) : null;
	const clearAbove = variant === "dropdowns" || variant === "dropdowns-date";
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
	const oneRow = variant === "simple" && !dates;
	let left: ReactNode = null;
	let right: ReactNode = null;
	if (variant === "simple") {
		left = search;
		right = (
			<>
				{dates}
				{filtersButton(filters)}
			</>
		);
	} else if (variant === "tabs-search") {
		left = segmentsNode;
		right = (
			<>
				{search}
				{extra}
				{filtersButton(filters)}
			</>
		);
	} else if (variant === "tabs-date") {
		left = segmentsNode;
		right = (
			<>
				{dates}
				{filtersButton(filters)}
			</>
		);
	} else if (variant === "date") {
		left = (
			<>
				{extra}
				{dates}
			</>
		);
		right = (
			<>
				{search}
				{filtersButton(filters)}
			</>
		);
	} else if (variant === "dropdowns") {
		left = fieldsNode;
		right = clearButton;
	} else if (variant === "dropdowns-date") {
		left = (
			<>
				{fieldsNode}
				{clearButton}
			</>
		);
		right = (
			<>
				{dates}
				{filtersButton(labels?.moreFilters ?? say("filterRules.moreFilters"))}
				{onOpenSearch ? (
					<Button
						hierarchy="secondary"
						size="sm"
						iconOnly={<SearchLg size={20} />}
						label={saidLabel(searchName)}
						onClick={onOpenSearch}
					/>
				) : null}
			</>
		);
	} else {
		// advanced: one row per condition; without conditions, only the button to add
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
							// biome-ignore lint/suspicious/noArrayIndexKey: conditions are edited by position
							key={i}
							className="flex flex-wrap items-center gap-2"
						>
							{i === 0 ? (
								<Button
									hierarchy="secondary"
									size="sm"
									iconOnly={FilterLines}
									label={saidLabel(labels?.addFilter ?? say("filterRules.addAFilter"))}
									data-add-filter=""
									onClick={add}
								/>
							) : (
								<span className="w-9" />
							)}
							{c ? (
								<>
									<div className="w-40 @max-xl:w-28 @max-xl:flex-1">
										<Named
											as={OptionSelect}
											variant="field"
											size="sm"
											aria-label={
												labels?.field?.(i + 1) ?? say("filterRules.field", i + 1)
											}
											value={c.field}
											options={conditionFields}
											onChange={(v) => set(i, { field: v })}
										/>
									</div>
									<div className="w-40 @max-xl:w-28 @max-xl:flex-1">
										<Named
											as={OptionSelect}
											variant="field"
											size="sm"
											aria-label={
												labels?.operator?.(i + 1) ??
												say("filterRules.operator", i + 1)
											}
											value={c.operator}
											options={conditionOperators}
											onChange={(v) => set(i, { operator: v })}
										/>
									</div>
									{/* The X never goes down alone: when they do not fit, the value and its X go under the field */}
									<div className="flex items-center gap-2 @max-xl:basis-full @max-xl:pl-11">
										<Named
											as="input"
											aria-label={
												labels?.value?.(i + 1) ?? say("filterRules.value", i + 1)
											}
											value={c.value}
											placeholder={labels?.enterValue ?? say("filterRules.enterValue")}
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
											label={saidLabel(
												labels?.remove?.(i + 1) ?? say("filterRules.remove", i + 1),
											)}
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
							{said(filters)}
							{conditions.length ? ` (${conditions.length})` : null}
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
		<div className={cx("@container flex w-full min-w-64 flex-col gap-3 font-body", className)}>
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
			{count && variant !== "advanced" ? (
				<ActiveFilters
					list={activeFilters}
					onRemove={onRemoveFilter}
					onClear={clearAbove ? undefined : onClear}
					clear={clear}
				/>
			) : null}
		</div>
	);
}
