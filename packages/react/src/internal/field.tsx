import type { FormEventHandler, ReactNode } from "react";
import { cx } from "./cx.js";

export type FieldSize = "sm" | "md" | "lg";

export interface FieldProps {
	/** Visible label above the field. The placeholder never replaces it. */
	label?: ReactNode;
	/** Adds the asterisk after the label (`text-brand-tertiary`, red with an error). */
	required?: boolean;
	/** Hint below the field. An `error` with text replaces it. */
	hint?: ReactNode;
	/** Error message, or `true` to mark the error without a text. */
	error?: string | boolean;
	/**
	 * Node at the end of the label row, on the right and outside the `<label>`: a "Changed" with its "Reset" button,
	 * for example. A click on it does not focus the field or open the dropdown.
	 */
	labelAside?: ReactNode;
}

// 1px border and shadow-xs; on focus, only the 2px border in border-brand (no outer ring, like the Figma).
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

/** Padding of the frame, or of each segment in split fields (text in front, dropdowns, counter). */
export const fieldPadding = (size: FieldSize = "md") =>
	size === "lg" ? "gap-2 px-3.5 py-2.5" : "gap-2 px-3 py-2";

/** Separates a segment from the previous one with the border of the controls. */
export const fieldSeparator = "border-l border-primary";

/** Segment of fixed text or native dropdown inside the frame: `text-tertiary`, without its own background. */
export const addonClasses = (size: FieldSize = "md") =>
	cx(
		"flex flex-none items-center self-stretch font-body text-md font-normal text-tertiary",
		size === "sm" && "text-sm pointer-coarse:text-md/5",
		fieldPadding(size),
	);

/** Classes of the native element: without its own border, the control renders the frame. */
export const nativeClasses = (size: FieldSize = "md") =>
	cx(
		"min-w-0 flex-1 border-0 bg-transparent p-0 font-body text-md font-normal text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed",
		size === "sm" && "text-sm pointer-coarse:text-md/5",
	);

/**
 * Classes of the frame. With `flush` it has no padding: each segment sets its own (`fieldPadding`) and the frame clips
 * what sticks out so that the segments respect the radius.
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

/** Label, control and hint or error, linked by `id`. Shared by Input, Textarea and Select. */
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

/** ARIA attributes that link the control with its hint or error. */
export const describedBy = (id: string, { hint, error }: FieldProps) => ({
	"aria-invalid": error ? true : undefined,
	"aria-describedby": hint || (typeof error === "string" && error) ? `${id}-hint` : undefined,
});
