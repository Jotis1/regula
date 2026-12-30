"use client";

import { useState } from "react";
import { cx } from "../internal/cx.js";
import {
	AddButton,
	blankRule,
	FilterActions,
	FilterEmpty,
	type FilterField,
	type FilterLabels,
	FilterRows,
	type FilterRule,
} from "../internal/filter-rules.js";
import { isComplete } from "./FilterMenu.js";
import { useMessages } from "./RegulaMessages.js";

export interface FilterPanelProps {
	/** The fields to filter by; with `options`, their value is chosen in a list with checkboxes. */
	fields: FilterField[];
	/** The ways a field can be compared, each with its value and its text. */
	operators: { value: string; label: string }[];
	/** The starting filters (the applied ones). @default [] */
	defaultValue?: FilterRule[];
	/** Receives the complete filters on pressing "Aplicar filtros", or `[]` with "Limpiar todo". */
	onApply?: (rules: FilterRule[]) => void;
	/** Texts for the panel, to translate. */
	labels?: Partial<FilterLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Content of the filters panel (Figma `Filters slideout menu`, `12232:375462`), to put it inside a `Slideout` with the
 * title «Filtros»: one row per filter (field and operator above, value below), «Añadir filtro» and, in the footer,
 * «Limpiar todo» and «Aplicar filtros». Without filters, it says so.
 */
export function FilterPanel({
	fields,
	operators,
	defaultValue = [],
	onApply,
	labels,
	className,
}: FilterPanelProps) {
	const m = useMessages();
	const t = { ...m.filterRules, ...labels };
	const [draft, setDraft] = useState<FilterRule[]>(defaultValue);
	const apply = (rules: FilterRule[]) => {
		if (!rules.length) setDraft([]);
		onApply?.(rules.filter(isComplete));
	};
	return (
		<div data-filters="" className={cx("flex flex-1 flex-col gap-6 font-body", className)}>
			{draft.length ? (
				<div className="flex flex-col items-start gap-6">
					<div className="w-full">
						<FilterRows
							rules={draft}
							fields={fields}
							operators={operators}
							layout="stacked"
							onChange={setDraft}
							t={t}
						/>
					</div>
					<AddButton onAdd={() => setDraft([...draft, blankRule(operators)])} t={t} />
				</div>
			) : (
				<FilterEmpty onAdd={() => setDraft([blankRule(operators)])} t={t} />
			)}
			{/* The footer stays at the bottom of the Slideout: it pushes with mt-auto and sticks to the edge on scrolling. It
			    goes down the 24px of its margin, which would otherwise be seen below, and leaves 1px free on each side: the
			    border of the panel. */}
			<div className="sticky -bottom-6 -mx-[23px] -mb-6 mt-auto flex justify-end bg-primary_alt px-[23px] py-4 shadow-[inset_0_1px_0_var(--border-secondary)]">
				<FilterActions onClear={() => apply([])} onApply={() => apply(draft)} t={t} />
			</div>
		</div>
	);
}
