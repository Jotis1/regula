import { type Ref, type TextareaHTMLAttributes, useId } from "react";
import { cx } from "../internal/cx.js";
import {
	controlClasses,
	describedBy,
	type FieldProps,
	FieldShell,
	nativeClasses,
} from "../internal/field.js";

export interface TextareaProps extends FieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
	/**
	 * Tamaño del Figma (`Textarea input field`, `1238:278`): `md` (texto de 16 px, caja de 128) o `sm` (texto de 14 px,
	 * pista de 12 y caja de 110).
	 * @default "md"
	 */
	size?: "sm" | "md";
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLTextAreaElement>;
}

/** Campo de texto multilínea con la misma etiqueta, pista y estados que `Input`. */
export function Textarea({
	label,
	labelAside,
	required,
	hint,
	error,
	id: givenId,
	className,
	disabled,
	rows = 4,
	size,
	...rest
}: TextareaProps) {
	const sm = size === "sm";
	const autoId = useId();
	const id = givenId ?? autoId;
	return (
		<FieldShell
			id={id}
			label={label}
			labelAside={labelAside}
			required={required}
			hint={hint}
			error={error}
			className={className}
			size={sm ? "sm" : undefined}
		>
			<div className={cx(controlClasses(undefined, error, disabled), sm ? "px-3 py-3" : "px-3.5 py-3")}>
				<textarea
					id={id}
					rows={rows}
					required={required}
					disabled={disabled}
					{...describedBy(id, { hint, error })}
					{...rest}
					className={cx(nativeClasses(sm ? "sm" : undefined), "min-h-lh resize-y")}
				/>
			</div>
		</FieldShell>
	);
}
