"use client";

import { type Ref, useId } from "react";
import { type FieldProps, FieldShell, type FieldSize } from "../internal/field.js";
import type { IconProp } from "../internal/icon.js";
import { OptionCombobox } from "../internal/option-combobox.js";
import { OptionSelect, type SelectOption } from "../internal/option-select.js";
import { useFieldError } from "../internal/use-field-error.js";
import { MultiSelect } from "./MultiSelect.js";

export type { SelectOption };

interface SelectBaseProps extends FieldProps {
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
}

export interface SingleSelectProps extends SelectBaseProps {
	/** `default`: pick one option. */
	type?: "default";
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
	/** Texto de la lista cuando la búsqueda no encuentra nada. Por defecto, «Sin resultados». */
	emptyLabel?: string;
}

export interface TagsSelectProps extends SelectBaseProps {
	/** Varias opciones elegidas, que el campo enseña como etiquetas. Con buscador dentro de la lista. */
	type: "tags";
	/** Selected options (controlled). */
	value?: string[];
	/** Options selected at the start (uncontrolled). */
	defaultValue?: string[];
	/** Recibe los valores elegidos. */
	onChange?: (values: string[]) => void;
}

export type SelectProps = SingleSelectProps | TagsSelectProps;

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

	if (props.type === "tags") {
		return (
			<MultiSelect
				display="tags"
				ref={props.ref as Ref<HTMLButtonElement>}
				id={id}
				label={label}
				labelAside={labelAside}
				required={required}
				hint={hint}
				error={error}
				size={size}
				disabled={disabled}
				className={className}
				placeholder={placeholder}
				name={props.name}
				defaultOpen={props.defaultOpen}
				value={props.value}
				defaultValue={props.defaultValue}
				onChange={props.onChange}
				options={options.map((o) =>
					typeof o === "string"
						? o
						: {
								value: o.value,
								label: typeof o.label === "string" ? o.label : (o.textValue ?? o.value),
								supporting: o.supporting,
							},
				)}
			/>
		);
	}

	const {
		type: _type,
		searchable,
		emptyLabel,
		value,
		defaultValue,
		onChange,
		name,
		form,
		autoComplete,
		defaultOpen,
	} = props;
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
					emptyLabel={emptyLabel}
				/>
			) : (
				<OptionSelect {...shared} ref={props.ref as Ref<HTMLButtonElement>} variant="field" />
			)}
		</FieldShell>
	);
}
