"use client";

import { type Ref, useId } from "react";
import { type FieldProps, FieldShell, type FieldSize } from "../internal/field.js";
import type { IconProp } from "../internal/icon.js";
import { OptionCombobox } from "../internal/option-combobox.js";
import { OptionSelect, type SelectOption } from "../internal/option-select.js";
import { useFieldError } from "../internal/use-field-error.js";

export type { SelectOption };

export interface SelectProps extends FieldProps {
	/** Short list (up to about 12). With more, use `searchable`. */
	options: SelectOption[];
	/** What the field says with nothing chosen. Without it, it starts with the first option chosen. */
	placeholder?: string;
	/**
	 * Height: `sm` 36 - `md` 40 - `lg` 44.
	 * @default "md"
	 */
	size?: FieldSize;
	/** Leading icon, 20px in `fg-quaternary`. */
	icon?: IconProp;
	/** Disables the control. */
	disabled?: boolean;
	/** Name of the field when the form is sent. */
	name?: string;
	/** Id of the `<form>` the control belongs to. */
	form?: string;
	/** Hint for the browser's autofill. */
	autoComplete?: string;
	/** Accessible name if there is no visible `label`. */
	"aria-label"?: string;
	/** Open from the start, for previews. */
	defaultOpen?: boolean;
	/** Id of the control, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** The element that takes the focus, to call `focus()` on it: a button or, with `searchable`, an `<input>`. */
	ref?: Ref<HTMLElement>;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Selected option (controlled). */
	value?: string;
	/** Option selected at the start (uncontrolled). */
	defaultValue?: string;
	/** Gets the value of the chosen option (not the event). */
	onChange?: (value: string) => void;
	/**
	 * The field is a text box: as you type, the list only shows the options that contain what is written, the first one
	 * is highlighted and Enter chooses it. Without `placeholder`, the field says "Buscar" and starts with none chosen.
	 */
	searchable?: boolean;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Text of the list when the search finds nothing. @default "Sin resultados" */
		noResults?: string;
	};
}

/**
 * Dropdown of a short list with the look of `Input`: options with supporting text, icon, avatar or dot, and a check on
 * the chosen one.
 */
export function Select(props: SelectProps) {
	const {
		label,
		labelAside,
		required,
		hint,
		error,
		options,
		placeholder,
		size = "md",
		icon,
		id: givenId,
		className,
		disabled,
	} = props;
	const autoId = useId();
	const id = givenId ?? autoId;
	const shown = useFieldError(error, props.value);

	const { searchable, labels, value, defaultValue, onChange, name, form, autoComplete, defaultOpen } =
		props;
	const message = typeof shown.error === "string" && shown.error ? shown.error : hint;
	const shared = {
		id,
		name,
		form,
		autoComplete,
		defaultOpen,
		value,
		defaultValue,
		onChange: (next: string) => {
			shown.clearError();
			onChange?.(next);
		},
		options,
		placeholder,
		size,
		icon,
		disabled,
		required,
		invalid: Boolean(shown.error),
		"aria-label": props["aria-label"],
		"aria-labelledby": label ? `${id}-label` : undefined,
		"aria-describedby": message ? `${id}-hint` : undefined,
	};
	return (
		<FieldShell
			id={id}
			label={label}
			labelAside={labelAside}
			required={required}
			hint={hint}
			error={shown.error}
			size={size}
			className={className}
			onInvalidCapture={shown.onInvalidCapture}
		>
			{searchable ? (
				<OptionCombobox
					{...shared}
					ref={props.ref as Ref<HTMLInputElement>}
					emptyLabel={labels?.noResults}
				/>
			) : (
				<OptionSelect {...shared} ref={props.ref as Ref<HTMLButtonElement>} variant="field" />
			)}
		</FieldShell>
	);
}
