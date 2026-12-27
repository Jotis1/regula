import type { FormEventHandler, ReactNode } from "react";
import { cx } from "./cx.js";

export type FieldSize = "sm" | "md" | "lg";

export interface FieldProps {
	/** Etiqueta visible encima del campo. El placeholder nunca la sustituye. */
	label?: ReactNode;
	/** Añade el asterisco tras la etiqueta (`text-brand-tertiary`, rojo con error). */
	required?: boolean;
	/** Pista bajo el campo. Con `error` de texto, la sustituye. */
	hint?: ReactNode;
	/** Mensaje de error, o `true` para marcar el error sin texto. */
	error?: string | boolean;
	/**
	 * Nodo al final de la fila de la etiqueta, a la derecha y fuera del `<label>`: un «Cambiado» con su botón
	 * «Restablecer», por ejemplo. Un clic en él no enfoca el campo ni abre el desplegable.
	 */
	labelAside?: ReactNode;
}

// Borde de 1px y shadow-xs; en foco, solo el borde de 2px en border-brand (sin anillo exterior, como el Figma).
const CONTROL =
	"flex items-center rounded-lg bg-primary text-fg-quaternary transition-shadow duration-100 ease-linear shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] focus-within:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]";
const CONTROL_ERROR =
	"shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-error_subtle)] focus-within:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-error)]";
const CONTROL_SIZE: Record<FieldSize, string> = {
	sm: "",
	md: "min-h-10",
	lg: "min-h-11",
};

/** Paints the frame's own border again above its children: a solid background inside would cover it. */
export const borderOnTop =
	"relative isolate overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:[box-shadow:inherit] after:content-['']";

/** Relleno del marco, o de cada tramo en los campos partidos (texto delante, desplegables, contador). */
export const fieldPadding = (size: FieldSize = "md") =>
	size === "lg" ? "gap-2 px-3.5 py-2.5" : "gap-2 px-3 py-2";

/** Separa un tramo del anterior con el borde de los controles. */
export const fieldSeparator = "border-l border-primary";

/** Tramo de texto fijo o desplegable nativo dentro del marco: `text-tertiary`, sin fondo propio. */
export const addonClasses = (size: FieldSize = "md") =>
	cx(
		"flex flex-none items-center self-stretch font-body text-md font-normal text-tertiary",
		size === "sm" && "text-sm pointer-coarse:text-md/5",
		fieldPadding(size),
	);

/** Clases del elemento nativo: sin borde propio, el control pinta el marco. */
export const nativeClasses = (size: FieldSize = "md") =>
	cx(
		"min-w-0 flex-1 border-0 bg-transparent p-0 font-body text-md font-normal text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed",
		size === "sm" && "text-sm pointer-coarse:text-md/5",
	);

/**
 * Clases del marco. Con `flush` no lleva relleno: cada tramo pone el suyo (`fieldPadding`) y el marco
 * recorta lo que sobresale para que los tramos respeten el radio.
 */
export const controlClasses = (
	size: FieldSize | undefined,
	error: FieldProps["error"],
	disabled?: boolean,
	flush = false,
) =>
	cx(
		CONTROL,
		flush ? borderOnTop : fieldPadding(size),
		size && CONTROL_SIZE[size],
		error && CONTROL_ERROR,
		disabled && "opacity-50",
	);

interface FieldShellProps extends FieldProps {
	id: string;
	size?: FieldSize;
	className?: string;
	onInvalidCapture?: FormEventHandler;
	children: ReactNode;
}

/** The row of the label. With `group` it names a group of controls, so it points at none of them. */
export function FieldLabel({
	id,
	label,
	required,
	error,
	labelAside,
	group,
}: Pick<FieldShellProps, "id" | "label" | "required" | "error" | "labelAside"> & { group?: boolean }) {
	const Label = group ? "span" : "label";
	const labelEl = label ? (
		<Label
			id={`${id}-label`}
			htmlFor={group ? undefined : id}
			className="text-sm font-medium text-secondary"
		>
			{label}
			{required ? (
				<span
					aria-hidden="true"
					className={cx("ml-0.5", error ? "text-error-primary" : "text-brand-tertiary")}
				>
					*
				</span>
			) : null}
		</Label>
	) : null;
	if (labelAside == null || labelAside === false) return labelEl;
	return (
		<div className="flex min-w-0 items-center gap-2">
			{labelEl}
			<div className="ml-auto flex flex-none items-center gap-2">{labelAside}</div>
		</div>
	);
}

/** The hint under the control or, instead of it, the text of the error. */
export function FieldMessage({
	id,
	hint,
	error,
	size,
}: Pick<FieldShellProps, "id" | "hint" | "error" | "size">) {
	const message = typeof error === "string" && error ? error : hint;
	if (!message) return null;
	return (
		<p
			id={`${id}-hint`}
			className={cx(
				"m-0 text-sm font-normal",
				size === "sm" && "text-xs",
				error ? "text-error-primary" : "text-tertiary",
			)}
		>
			{message}
		</p>
	);
}

/** Etiqueta, control y pista o error, enlazados por `id`. Compartido por Input, Textarea y Select. */
export function FieldShell({
	id,
	label,
	required,
	hint,
	error,
	size = "md",
	className,
	labelAside,
	onInvalidCapture,
	children,
}: FieldShellProps) {
	return (
		<div
			className={cx("flex min-w-0 flex-col gap-1.5 font-body", className)}
			onInvalidCapture={onInvalidCapture}
		>
			<FieldLabel id={id} label={label} required={required} error={error} labelAside={labelAside} />
			{children}
			<FieldMessage id={id} hint={hint} error={error} size={size} />
		</div>
	);
}

/** Atributos ARIA que enlazan el control con su pista o error. */
export const describedBy = (id: string, { hint, error }: FieldProps) => ({
	"aria-invalid": error ? true : undefined,
	"aria-describedby": hint || (typeof error === "string" && error) ? `${id}-hint` : undefined,
});
