"use client";

import { type Ref, useId } from "react";
import { type FieldProps, FieldShell, type FieldSize } from "../internal/field.js";
import type { IconProp } from "../internal/icon.js";
import { OptionCombobox } from "../internal/option-combobox.js";
import { OptionSelect, type SelectOption } from "../internal/option-select.js";
import { useFieldError } from "../internal/use-field-error.js";

export type { SelectOption };

export interface SelectProps extends FieldProps {
	/** Lista corta (hasta ~12). Con más, usa `searchable`. */
	options: SelectOption[];
	/** Lo que dice el campo sin nada elegido. Sin él, parte con la primera opción elegida. */
	placeholder?: string;
	/**
	 * Alto: `sm` 36 - `md` 40 - `lg` 44.
	 * @default "md"
	 */
	size?: FieldSize;
	/** Icono inicial, 20px en `fg-quaternary`. */
	icon?: IconProp;
	/** Disables the control. */
	disabled?: boolean;
	/** Nombre del campo al enviar el formulario. */
	name?: string;
	/** Id of the `<form>` the control belongs to. */
	form?: string;
	/** Hint for the browser's autofill. */
	autoComplete?: string;
	/** Nombre accesible si no hay `label` visible. */
	"aria-label"?: string;
	/** Abierto de inicio, para vistas previas. */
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
	/** Recibe el valor de la opción elegida (no el evento). */
	onChange?: (value: string) => void;
	/**
	 * El campo es un cuadro de texto: al escribir, la lista solo enseña las opciones que contienen lo escrito, la primera
	 * queda marcada y Enter la elige. Sin `placeholder`, el campo dice «Buscar» y no parte con ninguna elegida.
	 */
	searchable?: boolean;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Text of the list when the search finds nothing. @default "Sin resultados" */
		noResults?: string;
	};
}

/** Desplegable de lista corta con el aspecto de `Input`: opciones con apoyo, icono, avatar o punto, y check en la elegida. */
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
