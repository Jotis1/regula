"use client";

import { Plus, XClose } from "@untitledui/icons";
// What `FilterMenu` and `FilterPanel` share (Figma `Filters dropdown menu` and `Filters slideout menu`): the filter
// rows (field, operator and value), the empty state and the footer buttons.
import { Button } from "../components/Button.js";
import { MultiSelect, type MultiSelectOption } from "../components/MultiSelect.js";
import { cx } from "./cx.js";
import { OptionSelect } from "./option-select.js";
import { removeAndFocus } from "./removable.js";

/** Something to filter by. */
export interface FilterField {
	/** Identifies the field: it is the `field` of a rule. */
	value: string;
	/** What is read in the list. */
	label: string;
	/** With options, the value is chosen in a list with checkboxes, search, "Restablecer" and "Elegir todo". */
	options?: MultiSelectOption[];
}

/** A condition: a field, an operator and a value. */
export interface FilterRule {
	/** The `value` of the field; empty until one is chosen. */
	field: string;
	/** The `value` of the operator. */
	operator: string;
	/** Text, or the list of chosen options if the field has `options`. */
	value: string | string[];
}

/** The texts that the component brings, to replace or translate them. */
export interface FilterLabels {
	/** The button that opens the panel, and its title. */
	filters: string;
	/** The button that adds a condition. */
	addFilter: string;
	/** The button that removes them all. */
	clearAll: string;
	/** The button that applies them. */
	apply: string;
	/** The title without conditions. */
	emptyTitle: string;
	/** The text without conditions. */
	emptyDescription: string;
	/** What a field reads until one is chosen. */
	selectField: string;
	/** What the empty value reads. */
	enterValue: string;
	/** Name of the field of each condition, by its number. */
	field: (n: number) => string;
	/** Name of the operator of each condition, by its number. */
	operator: (n: number) => string;
	/** Name of the value of each condition, by its number. */
	value: (n: number) => string;
	/** Name of the button that removes each condition, by its number. */
	remove: (n: number) => string;
	/** "2 elegidos" in the value of a list. */
	selected: (n: number) => string;
	/** What follows the number in the name of the trigger: "Filtros 3 filtros activos". */
	active: (n: number) => string;
}

const NATIVE_INPUT =
	"h-9 w-full min-w-0 rounded-lg border-0 bg-primary px-3 font-body text-sm pointer-coarse:text-md/5 text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] placeholder:text-placeholder focus-visible:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none";

const supportingOf = (o: MultiSelectOption) => (typeof o === "string" ? undefined : o.supporting);

/**
 * The filter rows. `row` (menu): field, operator and value on one line and the X; `stacked` (panel): field and operator
 * on one line and, below, the value with the X.
 */
export function FilterRows({
	rules,
	fields,
	operators,
	layout,
	onChange,
	t,
}: {
	rules: FilterRule[];
	fields: FilterField[];
	operators: { value: string; label: string }[];
	layout: "row" | "stacked";
	onChange: (rules: FilterRule[]) => void;
	t: FilterLabels;
}) {
	return (
		<ul
			className={cx(
				"m-0 flex list-none flex-col p-0",
				layout === "row" ? "gap-3 max-sm:gap-5" : "gap-5",
			)}
		>
			{rules.map((rule, i) => (
				<RuleRow
					// biome-ignore lint/suspicious/noArrayIndexKey: filters are edited by position
					key={i}
					rule={rule}
					n={i + 1}
					fields={fields}
					operators={operators}
					layout={layout}
					t={t}
					onPatch={(patch) => onChange(rules.map((r, k) => (k === i ? { ...r, ...patch } : r)))}
					onRemove={() => onChange(rules.filter((_, k) => k !== i))}
				/>
			))}
		</ul>
	);
}

function RuleRow({
	rule,
	n,
	fields,
	operators,
	layout,
	t,
	onPatch,
	onRemove,
}: {
	rule: FilterRule;
	n: number;
	fields: FilterField[];
	operators: { value: string; label: string }[];
	layout: "row" | "stacked";
	t: FilterLabels;
	onPatch: (patch: Partial<FilterRule>) => void;
	onRemove: () => void;
}) {
	const field = fields.find((f) => f.value === rule.field);
	const width = layout === "row" ? "w-40 min-w-0 shrink max-sm:flex-1" : "min-w-0 flex-1";
	// In the menu on a phone, the value takes a line of its own
	const own = layout === "row" && "max-sm:basis-full";
	const fieldSelect = (
		<OptionSelect
			variant="field"
			size="sm"
			aria-label={t.field(n)}
			value={rule.field}
			placeholder={t.selectField}
			options={fields}
			// When the field changes, the value is emptied: it can go from text to a list
			onChange={(v) =>
				onPatch({ field: v, value: fields.find((f) => f.value === v)?.options ? [] : "" })
			}
		/>
	);
	const operatorSelect = (
		<OptionSelect
			variant="field"
			size="sm"
			aria-label={t.operator(n)}
			value={rule.operator}
			options={operators}
			onChange={(v) => onPatch({ operator: v })}
		/>
	);
	const valueField = field?.options ? (
		<MultiSelect
			label={<span className="sr-only">{t.value(n)}</span>}
			size="sm"
			options={field.options}
			value={Array.isArray(rule.value) ? rule.value : []}
			onChange={(v) => onPatch({ value: v })}
			placeholder={t.enterValue}
			summary={(sel) => t.selected(sel.length)}
			summarySupporting={(sel) => {
				const parts = sel.map((o) => supportingOf(o)).filter((s) => typeof s === "string");
				// «16 usuarios»: adds up the figures of the supporting texts if they all start with a number
				const nums = parts.map((s) => Number.parseInt(String(s), 10));
				if (!parts.length || nums.some(Number.isNaN)) return null;
				const unit = String(parts[0]).replace(/^\d+\s*/, "");
				return `${nums.reduce((x, y) => x + y, 0)} ${unit}`;
			}}
			className={cx("min-w-0 flex-1 gap-0", own)}
		/>
	) : (
		<input
			aria-label={t.value(n)}
			value={typeof rule.value === "string" ? rule.value : ""}
			placeholder={t.enterValue}
			onChange={(e) => onPatch({ value: e.target.value })}
			className={cx(NATIVE_INPUT, "flex-1", own)}
		/>
	);
	const remove = (
		<Button
			hierarchy="tertiary"
			size="sm"
			iconOnly={<XClose size={20} />}
			label={t.remove(n)}
			data-remove=""
			onClick={(e) => {
				const all = e.currentTarget.closest("[data-filters]");
				removeAndFocus(e.currentTarget, onRemove, () => all?.querySelector("[data-add-filter]"));
			}}
			className="shrink-0"
		/>
	);
	return layout === "row" ? (
		<li className="flex items-center gap-1 max-sm:items-end">
			<div className="flex min-w-0 flex-1 items-center gap-3 max-sm:flex-wrap">
				<div className={width}>{fieldSelect}</div>
				<div className={width}>{operatorSelect}</div>
				{valueField}
			</div>
			{remove}
		</li>
	) : (
		<li className="flex flex-col gap-3">
			<div className="flex gap-3 pr-10">
				<div className={width}>{fieldSelect}</div>
				<div className={width}>{operatorSelect}</div>
			</div>
			<div className="flex items-center gap-1">
				{valueField}
				{remove}
			</div>
		</li>
	);
}

/** Without filters: title, explanation and «Añadir filtro». */
export function FilterEmpty({ onAdd, t }: { onAdd: () => void; t: FilterLabels }) {
	return (
		<div className="flex flex-col items-start gap-3">
			<div className="flex flex-col">
				<p className="m-0 text-sm font-semibold text-primary">{t.emptyTitle}</p>
				<p className="m-0 text-sm text-tertiary">{t.emptyDescription}</p>
			</div>
			<AddButton onAdd={onAdd} t={t} />
		</div>
	);
}

export function AddButton({ onAdd, t }: { onAdd: () => void; t: FilterLabels }) {
	return (
		<Button
			hierarchy="secondary"
			size="sm"
			iconLeading={<Plus size={16} />}
			data-add-filter=""
			onClick={onAdd}
		>
			{t.addFilter}
		</Button>
	);
}

/** «Limpiar todo» and «Aplicar filtros». */
export function FilterActions({
	onClear,
	onApply,
	t,
}: {
	onClear: () => void;
	onApply: () => void;
	t: FilterLabels;
}) {
	return (
		<div className="flex items-center gap-3">
			<Button hierarchy="secondary" size="sm" onClick={onClear}>
				{t.clearAll}
			</Button>
			<Button size="sm" onClick={onApply}>
				{t.apply}
			</Button>
		</div>
	);
}

/** A new row, with no field chosen and with the first operator. */
export const blankRule = (operators: { value: string }[]): FilterRule => ({
	field: "",
	operator: operators[0]?.value ?? "",
	value: "",
});
