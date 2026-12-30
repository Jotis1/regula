"use client";

import { ChevronDown, FilterLines } from "@untitledui/icons";
import { useState } from "react";
import { Button as AriaButton, Dialog, DialogTrigger } from "react-aria-components";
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
import { Floating } from "../internal/floating.js";
import { RAISED } from "../internal/raised.js";
import { useControllable } from "../internal/use-controllable.js";
import { useMessages } from "./RegulaMessages.js";

export type { FilterField, FilterLabels, FilterRule } from "../internal/filter-rules.js";

export interface FilterMenuProps {
	/** The fields to filter by; with `options`, their value is chosen in a list with checkboxes. */
	fields: FilterField[];
	/** The operators: "Is", "Contains", "Does not contain"… */
	operators: { value: string; label: string }[];
	/** The applied filters (controlled): how many there are is shown in the trigger. */
	value?: FilterRule[];
	/**
	 * Filters applied at the start (uncontrolled).
	 * @default []
	 */
	defaultValue?: FilterRule[];
	/**
	 * Receives the filters on pressing "Aplicar filtros" (without the half-filled rows), or `[]` with "Limpiar todo".
	 */
	onApply?: (rules: FilterRule[]) => void;
	/**
	 * Side of the menu relative to the button: `start` aligned to the left, `end` to the right.
	 * @default "start"
	 */
	align?: "start" | "end";
	/** Disables the control. */
	disabled?: boolean;
	/** Replaceable texts. */
	labels?: Partial<FilterLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const SECONDARY =
	"shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)] hover:bg-primary_hover";

/** A row is complete with field and value. */
export const isComplete = (r: FilterRule) =>
	r.field !== "" && (Array.isArray(r.value) ? r.value.length > 0 : r.value.trim() !== "");

/**
 * Filters menu (Figma `Filters dropdown menu`, `12232:366410`): the «Filtros» button with the number of active filters
 * opens a popover with one row per filter (field, operator and value), «Añadir filtro», «Limpiar todo» and «Aplicar
 * filtros». Without filters, it says so. Escape closes without applying.
 */
export function FilterMenu({
	fields,
	operators,
	value,
	defaultValue = [],
	onApply,
	align = "start",
	disabled,
	labels,
	className,
}: FilterMenuProps) {
	const m = useMessages();
	const t = { ...m.filterRules, ...labels };
	const [applied, setApplied] = useControllable(value, defaultValue, onApply);
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState<FilterRule[]>(applied);
	const count = applied.length;
	const onOpenChange = (o: boolean) => {
		// Each time it opens, the draft starts from what is applied
		if (o) setDraft(applied.length ? applied : []);
		setOpen(o);
	};
	const apply = (rules: FilterRule[]) => {
		setApplied(rules.filter(isComplete));
		setOpen(false);
	};
	return (
		<DialogTrigger isOpen={open} onOpenChange={onOpenChange}>
			<AriaButton
				isDisabled={disabled}
				className={cx(
					"inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg px-3 py-2 font-body text-sm font-semibold text-secondary outline-none focus-visible:shadow-focus-ring disabled:cursor-not-allowed disabled:opacity-50",
					count ? "bg-secondary" : "bg-primary",
					SECONDARY,
					className,
				)}
			>
				<FilterLines size={20} className="text-fg-quaternary" />
				<span className="flex items-center gap-1.5 px-0.5">
					{t.filters}
					{/* The spaces are for the accessible name: «Filtros 3 filtros activos»; in flex they are not seen */}
					{count ? " " : null}
					{count ? (
						<span className="rounded-md bg-primary px-1.5 py-0.5 text-xs font-medium text-secondary tabular-nums shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)]">
							{count}
						</span>
					) : null}
					{count ? <span className="sr-only">{` ${t.active(count)}`}</span> : null}
				</span>
				<ChevronDown size={16} className="text-fg-quaternary" />
			</AriaButton>
			<Floating
				placement={align === "end" ? "bottom end" : "bottom start"}
				offset={8}
				className="z-30 w-[min(624px,calc(100vw-32px))] outline-none"
			>
				<Dialog
					aria-label={t.filters}
					data-filters=""
					className={cx(
						RAISED,
						"flex max-h-[inherit] flex-col overflow-y-auto rounded-lg font-body shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)] outline-none",
					)}
				>
					{draft.length ? (
						<>
							<div className="p-4">
								<FilterRows
									rules={draft}
									fields={fields}
									operators={operators}
									layout="row"
									onChange={setDraft}
									t={t}
								/>
							</div>
							<div className="flex flex-wrap items-center justify-between gap-3 border-t border-secondary px-4 py-3">
								<AddButton onAdd={() => setDraft([...draft, blankRule(operators)])} t={t} />
								<FilterActions onClear={() => apply([])} onApply={() => apply(draft)} t={t} />
							</div>
						</>
					) : (
						<div className="p-4">
							<FilterEmpty onAdd={() => setDraft([blankRule(operators)])} t={t} />
						</div>
					)}
				</Dialog>
			</Floating>
		</DialogTrigger>
	);
}
