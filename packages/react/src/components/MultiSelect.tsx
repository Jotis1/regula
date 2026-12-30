"use client";

import { Check, ChevronDown, SearchLg } from "@untitledui/icons";
import { type ReactNode, type Ref, useId, useImperativeHandle, useRef, useState } from "react";
import {
	Button as AriaButton,
	Input as AriaInput,
	Autocomplete,
	Dialog,
	DialogTrigger,
	ListBox,
	ListBoxItem,
	SearchField,
	Text,
	useFilter,
} from "react-aria-components";
import { CHECK_ARIA, choiceBox } from "../internal/choice.js";
import { cx } from "../internal/cx.js";
import {
	controlClasses,
	type FieldProps,
	FieldShell,
	type FieldSize,
	nativeClasses,
} from "../internal/field.js";
import { Floating } from "../internal/floating.js";
import { RAISED } from "../internal/raised.js";
import { useControllable } from "../internal/use-controllable.js";
import { useFormReset } from "../internal/use-form-reset.js";
import { Button } from "./Button.js";
import { useMessages } from "./RegulaMessages.js";
import { Tag } from "./Tag.js";

/** An option of the list: a text, or an object if its value is not what it says. */
export type MultiSelectOption =
	| string
	| {
			/** Identifies the option: it is what `onChange` gives. */
			value: string;
			/** What is read in the list. */
			label: string;
			/** A second text next to it, more discreet. */
			supporting?: ReactNode;
			/** It cannot be chosen. One that is already chosen stays. */
			disabled?: boolean;
	  };

type Option = Exclude<MultiSelectOption, string>;

/** The texts that the component brings, to replace or translate them. */
export interface MultiSelectLabels {
	/** Placeholder and accessible name of the search box. @default "Buscar" */
	search: string;
	/** Title shown when the search finds no options. @default "Sin resultados" */
	noResults: string;
	/** Text under `noResults`. @default "Prueba con otra palabra." */
	noResultsHint: string;
	/** Text of the button that clears the search. @default "Borrar búsqueda" */
	clearSearch: string;
	/** Text of the button that clears the selection. @default "Restablecer" */
	reset: string;
	/** Text of the button that selects every option. @default "Elegir todo" */
	selectAll: string;
}

export interface MultiSelectProps extends FieldProps {
	/** The options to choose from. */
	options: MultiSelectOption[];
	/** Selected values (controlled). */
	value?: string[];
	/** Values selected at the start (uncontrolled). */
	defaultValue?: string[];
	/** Called with the selected values when the selection changes. */
	onChange?: (values: string[]) => void;
	/** What the field says with nothing chosen. */
	placeholder?: string;
	// `tags` is `Select type="tags"` in the Figma
	/**
	 * How the field shows what is chosen.
	 * - `summary`: a short text in one line. The field keeps its height.
	 * - `tags`: a tag for each option, and the field grows if they do not fit. They have no X: uncheck them in the list.
	 * @default "summary"
	 */
	variant?: "summary" | "tags";
	/** Summary of what is chosen. By default, "1 elegido" or "n elegidos". */
	summary?: (selected: Exclude<MultiSelectOption, string>[]) => ReactNode;
	/** Supporting text after the summary, in `text-tertiary` (e.g. "16 users"). */
	summarySupporting?: (selected: Exclude<MultiSelectOption, string>[]) => ReactNode;
	/**
	 * Height of the field: `sm` 36 - `md` 40 - `lg` 44.
	 * @default "md"
	 */
	size?: FieldSize;
	/** Disables the control. */
	disabled?: boolean;
	/**
	 * Name of the field when the form is sent: one field per value, as in a `<select multiple>`. They are read with
	 * `formData.getAll(name)`.
	 */
	name?: string;
	/** Id of the `<form>` the control belongs to. */
	form?: string;
	/** Accessible name if there is no visible `label`. */
	"aria-label"?: string;
	/** Open from the start, inline and without taking the focus: for previews. */
	defaultOpen?: boolean;
	/** The texts that the component brings, to replace or translate them. */
	labels?: Partial<MultiSelectLabels>;
	/** Id of the control, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLButtonElement>;
}

const PANEL = `${RAISED} flex max-h-[408px] min-w-60 flex-col overflow-hidden rounded-xl font-body shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)] outline-none`;

// The search box has no description or error. Without a value of its own, in the server HTML React Aria would point
// aria-describedby to its own ones, which do not exist; empty, it points to nothing.
const NO_DESCRIPTION = "";

const toOption = (o: MultiSelectOption): Option => (typeof o === "string" ? { value: o, label: o } : o);

/** Picker of several options with a search box and checkboxes; the field sums up what is chosen. */
export function MultiSelect({
	label,
	labelAside,
	required,
	hint,
	error: givenError,
	options,
	value,
	defaultValue = [],
	onChange,
	placeholder,
	variant = "summary",
	summary: summaryProp,
	summarySupporting,
	size = "md",
	disabled,
	name,
	form,
	"aria-label": ariaLabel,
	defaultOpen = false,
	labels,
	id: givenId,
	className,
	ref,
}: MultiSelectProps) {
	const m = useMessages();
	const summary = summaryProp ?? ((selected) => m.selectedCount(selected.length));
	const searchLabel = labels?.search ?? m.search;
	const emptyTitle = labels?.noResults ?? m.noResults;
	const emptyDescription = labels?.noResultsHint ?? m.tryAnother;
	const clearSearchLabel = labels?.clearSearch ?? m.clearSearch;
	const resetLabel = labels?.reset ?? m.reset;
	const selectAllLabel = labels?.selectAll ?? m.selectAll;
	const autoId = useId();
	const id = givenId ?? autoId;
	const [selected, setSelected] = useControllable(value, defaultValue, onChange);
	const [search, setSearch] = useState("");
	const [open, setOpen] = useState(defaultOpen);
	// Opened by the user: popover with the focus inside. Open from the start: inline, without taking the focus.
	const [byUser, setByUser] = useState(false);
	const { contains } = useFilter({ sensitivity: "base" });
	const all = options.map(toOption);
	/** What the list no longer has stays chosen, and the rest goes in the order of the list. */
	const choose = (has: (o: Option) => boolean) =>
		setSelected([
			...selected.filter((v) => !all.some((o) => o.value === v)),
			...all.filter(has).map((o) => o.value),
		]);
	const addShown = () =>
		choose((o) => selected.includes(o.value) || (!o.disabled && contains(o.label, search)));
	const chosen = all.filter((o) => selected.includes(o.value));
	const field = useRef<HTMLButtonElement>(null);
	useImperativeHandle(ref, () => field.current as HTMLButtonElement, []);
	// What the browser says when the form is sent with nothing chosen
	const [missing, setMissing] = useState("");
	useFormReset(
		() => field.current,
		() => {
			setMissing("");
			if (value === undefined) setSelected(defaultValue);
		},
	);
	const error = givenError || (selected.length ? undefined : missing);
	const message = typeof error === "string" && error ? error : hint;
	const listLabel = ariaLabel ?? (typeof label === "string" ? label : searchLabel);

	const panel = (
		<>
			<Autocomplete filter={contains} inputValue={search} onInputChange={setSearch}>
				<SearchField
					aria-label={searchLabel}
					autoFocus={byUser}
					// The search box would keep Escape to clear itself: here it always closes the list, without touching the
					// selection.
					onKeyDown={(e) => {
						if (e.key === "Escape") {
							setOpen(false);
							setByUser(false);
						}
					}}
					className="flex items-center gap-2 px-3.5 py-2.5 text-fg-quaternary shadow-[inset_0_-1px_0_var(--border-secondary)]"
				>
					<SearchLg size={20} />
					<AriaInput
						placeholder={searchLabel}
						aria-describedby={NO_DESCRIPTION}
						className={cx(nativeClasses(size), "[&::-webkit-search-cancel-button]:hidden")}
					/>
				</SearchField>
				<ListBox
					aria-label={listLabel}
					selectionMode="multiple"
					// By default, Escape would clear the selection: here it only closes the list.
					escapeKeyBehavior="none"
					selectedKeys={new Set(selected)}
					onSelectionChange={(keys) =>
						keys === "all" ? addShown() : choose((o) => keys.has(o.value))
					}
					renderEmptyState={() => (
						<div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
							<p className="m-0 text-sm font-semibold text-primary">{emptyTitle}</p>
							<p className="m-0 text-sm text-tertiary">{emptyDescription}</p>
							<span className="mt-3">
								<Button hierarchy="secondary" size="sm" onClick={() => setSearch("")}>
									{clearSearchLabel}
								</Button>
							</span>
						</div>
					)}
					className="min-h-0 flex-1 overflow-y-auto py-1 outline-none"
				>
					{all.map((o) => (
						<ListBoxItem
							key={o.value}
							id={o.value}
							textValue={o.label}
							isDisabled={o.disabled}
							className="group mx-1.5 my-px flex cursor-pointer items-center gap-2 rounded-md p-2 outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-focused:bg-primary_hover data-hovered:bg-primary_hover"
						>
							<span
								aria-hidden="true"
								className={cx(
									choiceBox("sm", false),
									"mt-0 group-data-selected:bg-brand-solid group-data-selected:shadow-none",
								)}
							>
								<span className={CHECK_ARIA}>
									<Check size={12} strokeWidth={1.67} />
								</span>
							</span>
							<span
								className={cx("flex min-w-0 gap-1.5", size === "sm" ? "text-sm" : "text-md")}
							>
								{/* Label and description with their React Aria slots: this way aria-labelledby and aria-describedby of the
								    option point to something in the server HTML too. The supporting text goes inside the label so that the
								    accessible name is everything that is seen; the description stays empty. */}
								<Text slot="label" className="flex min-w-0 gap-1.5">
									<span className="truncate font-medium text-primary">{o.label}</span>
									{o.supporting != null ? (
										<span className="truncate font-normal text-tertiary">
											{o.supporting}
										</span>
									) : null}
								</Text>
								<Text slot="description" className="hidden" />
							</span>
						</ListBoxItem>
					))}
				</ListBox>
			</Autocomplete>
			<div className="flex gap-3 p-3 shadow-[inset_0_1px_0_var(--border-secondary_alt)]">
				<Button hierarchy="secondary" size="sm" onClick={() => setSelected([])}>
					{resetLabel}
				</Button>
				<Button hierarchy="secondary" size="sm" onClick={addShown}>
					{selectAllLabel}
				</Button>
			</div>
		</>
	);

	return (
		<FieldShell
			id={id}
			label={label}
			labelAside={labelAside}
			required={required}
			hint={hint}
			error={error}
			size={size}
			className={className}
		>
			<div className="relative">
				{/* A button cannot be required: this field stops the form, and its focus goes to the button */}
				{required ? (
					<span id={`${id}-required`} hidden>
						{m.required}
					</span>
				) : null}
				{required ? (
					<input
						className="sr-only bottom-0"
						tabIndex={-1}
						aria-hidden="true"
						required
						disabled={disabled}
						form={form}
						value={selected.length ? "1" : ""}
						onChange={() => {}}
						onInvalid={(e) => setMissing(e.currentTarget.validationMessage)}
						// After the browser's own bubble: it closes when the field loses the focus
						onFocus={() => setTimeout(() => field.current?.focus())}
					/>
				) : null}
				<DialogTrigger
					// Open from the start, the list goes inline: for React Aria it is closed (otherwise, the field would point with
					// aria-controls to a popover that does not exist). Pressing the field opens the real popover.
					isOpen={open && byUser}
					onOpenChange={(next) => {
						// Emptied on opening: on closing, the whole list would be seen while it leaves
						if (next) setSearch("");
						setByUser(next);
						setOpen(next);
					}}
				>
					<AriaButton
						ref={field}
						id={id}
						isDisabled={disabled}
						form={form}
						aria-label={ariaLabel}
						aria-labelledby={
							ariaLabel ? `${id} ${id}-value` : label ? `${id}-label ${id}-value` : undefined
						}
						aria-describedby={
							[required && `${id}-required`, message && `${id}-hint`]
								.filter(Boolean)
								.join(" ") || undefined
						}
						onKeyDown={(e) => {
							// React Aria keeps every key that is handled here: Escape has to reach the layer around it
							if (e.key !== "ArrowDown") {
								e.continuePropagation();
								return;
							}
							setSearch("");
							setByUser(true);
							setOpen(true);
						}}
						className={cx(
							controlClasses(size, error, disabled),
							"w-full cursor-pointer text-left data-disabled:cursor-not-allowed",
							open && "shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]",
						)}
					>
						<span
							id={`${id}-value`}
							className={cx(
								"flex min-w-0 flex-1 gap-1.5",
								size === "sm" ? "text-sm" : "text-md",
								variant === "tags" && "flex-wrap",
							)}
						>
							{chosen.length && variant === "tags" ? (
								chosen.map((o) => (
									<Tag key={o.value} size="md" className="max-w-full">
										<span className="truncate">{o.label}</span>
									</Tag>
								))
							) : chosen.length ? (
								<>
									<span className="truncate font-medium text-primary">
										{summary(chosen)}
									</span>
									{summarySupporting ? (
										<span className="truncate text-tertiary">
											{summarySupporting(chosen)}
										</span>
									) : null}
								</>
							) : (
								<span className="truncate text-placeholder">{placeholder}</span>
							)}
						</span>
						<ChevronDown size={20} />
					</AriaButton>
					{open && !byUser ? null : (
						<Floating
							placement="bottom start"
							offset={4}
							className={cx("z-30 w-[var(--trigger-width)]", PANEL)}
						>
							<Dialog aria-label={listLabel} className="flex min-h-0 flex-col outline-none">
								{panel}
							</Dialog>
						</Floating>
					)}
				</DialogTrigger>
				{open && !byUser ? (
					// Open preview: the panel goes inline under the field, with no modal layer or focus.
					<div className={cx("absolute top-[calc(100%+4px)] right-0 left-0 z-30", PANEL)}>
						{panel}
					</div>
				) : null}
			</div>
			{name
				? selected.map((v) => (
						<input key={v} type="hidden" name={name} form={form} value={v} disabled={disabled} />
					))
				: null}
		</FieldShell>
	);
}
